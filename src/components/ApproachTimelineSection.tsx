"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  StageEngineerFigure,
  StagePrototypeFigure,
  StageResearchFigure,
  StageScaleFigure,
} from "./ApproachFigures";

const STAGES = [
  {
    step: "01",
    title: "Research",
    description: "Study the problem and what already exists.",
    Figure: StageResearchFigure,
    delay: 0.12,
  },
  {
    step: "02",
    title: "Prototype",
    description: "Build the smallest version that can prove us wrong.",
    Figure: StagePrototypeFigure,
    delay: 0.48,
  },
  {
    step: "03",
    title: "Engineer",
    description: "Rebuild what works into a reliable system.",
    Figure: StageEngineerFigure,
    delay: 0.84,
  },
  {
    step: "04",
    title: "Scale",
    description: "Grow it without losing clarity or control.",
    Figure: StageScaleFigure,
    delay: 1.2,
  },
] as const;

export function ApproachTimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();

  const active = Boolean(prefersReduced || isInView);

  return (
    <section
      ref={sectionRef}
      id="approach"
      aria-labelledby="approach-timeline-heading"
      className="py-24 sm:py-28 border-b border-[#24262A]/80 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16"
        >
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#737984] mb-3">
              02 / APPROACH
            </p>
            <h2
              id="approach-timeline-heading"
              className="text-[30px] sm:text-[36px] lg:text-[40px] font-medium leading-[1.15] tracking-[-0.03em] text-silver-heading"
            >
              From question to scale.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-[1.65] text-[#A0A5AE]">
            Every system starts as a question and earns its way to production.
          </p>
        </motion.div>

        {/* Desktop: 4 columns on one horizontal connected line */}
        <div className="hidden lg:block relative">
          {/* Base track + animated violet line + travelling pulse aligned with the node row */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[196px] h-px bg-[#24262A] overflow-hidden"
          >
            <motion.div
              className="h-full w-full origin-left bg-gradient-to-r from-[#7772E8]/80 via-[#8C87FF] to-[#7772E8]/80"
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              animate={active ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 1.45,
                ease: [0.22, 1, 0.36, 1],
              }}
            />

            {!prefersReduced && active && (
              <motion.div
                className="absolute top-0 h-full w-20 bg-gradient-to-r from-transparent via-[#C4C1FF] to-transparent"
                initial={{ left: "-15%", opacity: 0 }}
                animate={{
                  left: ["-15%", "115%"],
                  opacity: [0, 0.95, 0.95, 0],
                }}
                transition={{
                  duration: 2.8,
                  delay: 1.65,
                  repeat: Infinity,
                  repeatDelay: 0.9,
                  ease: "easeInOut",
                }}
              />
            )}
          </div>

          <div className="grid grid-cols-4 gap-8">
            {STAGES.map((stage) => {
              const Figure = stage.Figure;
              return (
                <div
                  key={stage.step}
                  tabIndex={0}
                  data-active={active ? "true" : "false"}
                  className="bs-stage group flex flex-col items-start rounded-md outline-none focus-visible:ring-1 focus-visible:ring-[#7772E8]/60"
                >
                  {/* Fixed-height figure container above the line */}
                  <motion.div
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0, y: 10, scale: 0.96 }
                    }
                    animate={
                      active
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: 10, scale: 0.96 }
                    }
                    transition={{
                      duration: prefersReduced ? 0 : 0.5,
                      delay: prefersReduced ? 0 : stage.delay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-[176px] w-full flex items-center justify-center mb-2"
                  >
                    <Figure />
                  </motion.div>

                  {/* Stage node centered over column on the horizontal line */}
                  <div className="relative z-10 w-full flex justify-center py-2 mb-5">
                    <motion.span
                      initial={
                        prefersReduced
                          ? {
                              borderColor: "#8C87FF",
                              backgroundColor: "#8C87FF",
                              boxShadow: "0 0 12px rgba(140, 135, 255, 0.55)",
                            }
                          : {
                              borderColor: "#2E3138",
                              backgroundColor: "#08090A",
                              boxShadow: "0 0 0px rgba(140, 135, 255, 0)",
                            }
                      }
                      animate={
                        active
                          ? {
                              borderColor: "#8C87FF",
                              backgroundColor: "#8C87FF",
                              boxShadow: "0 0 12px rgba(140, 135, 255, 0.55)",
                            }
                          : {
                              borderColor: "#2E3138",
                              backgroundColor: "#08090A",
                              boxShadow: "0 0 0px rgba(140, 135, 255, 0)",
                            }
                      }
                      transition={{
                        duration: prefersReduced ? 0 : 0.35,
                        delay: prefersReduced ? 0 : stage.delay,
                      }}
                      className="block w-2.5 h-2.5 rounded-full border-2"
                    />
                  </div>

                  {/* Stage copy */}
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={
                      active ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }
                    }
                    transition={{
                      duration: prefersReduced ? 0 : 0.45,
                      delay: prefersReduced ? 0 : stage.delay + 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#737984] mb-2">
                      {stage.step}
                    </p>
                    <h3 className="text-[18px] font-medium tracking-[-0.02em] text-silver-heading mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.65] text-[#A0A5AE]">
                      {stage.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet: Vertical line on the left with stacked stages */}
        <div className="lg:hidden relative pl-8">
          {/* Vertical track + animated violet line + travelling pulse */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[5px] top-3 bottom-3 w-px bg-[#24262A] overflow-hidden"
          >
            <motion.div
              className="w-full h-full origin-top bg-gradient-to-b from-[#7772E8]/80 via-[#8C87FF] to-[#7772E8]/80"
              initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0 }}
              animate={active ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 1.45,
                ease: [0.22, 1, 0.36, 1],
              }}
            />

            {!prefersReduced && active && (
              <motion.div
                className="absolute left-0 w-full h-16 bg-gradient-to-b from-transparent via-[#C4C1FF] to-transparent"
                initial={{ top: "-15%", opacity: 0 }}
                animate={{
                  top: ["-15%", "115%"],
                  opacity: [0, 0.95, 0.95, 0],
                }}
                transition={{
                  duration: 2.8,
                  delay: 1.65,
                  repeat: Infinity,
                  repeatDelay: 0.9,
                  ease: "easeInOut",
                }}
              />
            )}
          </div>

          <div className="flex flex-col gap-12">
            {STAGES.map((stage) => {
              const Figure = stage.Figure;
              return (
                <div
                  key={stage.step}
                  tabIndex={0}
                  data-active={active ? "true" : "false"}
                  className="bs-stage group relative rounded-md outline-none focus-visible:ring-1 focus-visible:ring-[#7772E8]/60"
                >
                  {/* Node on left vertical line */}
                  <motion.span
                    initial={
                      prefersReduced
                        ? {
                            borderColor: "#8C87FF",
                            backgroundColor: "#8C87FF",
                            boxShadow: "0 0 12px rgba(140, 135, 255, 0.55)",
                          }
                        : {
                            borderColor: "#2E3138",
                            backgroundColor: "#08090A",
                            boxShadow: "0 0 0px rgba(140, 135, 255, 0)",
                          }
                    }
                    animate={
                      active
                        ? {
                            borderColor: "#8C87FF",
                            backgroundColor: "#8C87FF",
                            boxShadow: "0 0 12px rgba(140, 135, 255, 0.55)",
                          }
                        : {
                            borderColor: "#2E3138",
                            backgroundColor: "#08090A",
                            boxShadow: "0 0 0px rgba(140, 135, 255, 0)",
                          }
                    }
                    transition={{
                      duration: prefersReduced ? 0 : 0.35,
                      delay: prefersReduced ? 0 : stage.delay,
                    }}
                    className="absolute -left-8 top-2 w-2.5 h-2.5 rounded-full border-2 z-10"
                  />

                  <motion.div
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0, y: 10, scale: 0.96 }
                    }
                    animate={
                      active
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: 10, scale: 0.96 }
                    }
                    transition={{
                      duration: prefersReduced ? 0 : 0.5,
                      delay: prefersReduced ? 0 : stage.delay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="h-[160px] sm:h-[180px] w-full flex items-center justify-start mb-4">
                      <Figure />
                    </div>

                    <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#737984] mb-1.5">
                      {stage.step}
                    </p>
                    <h3 className="text-[18px] font-medium tracking-[-0.02em] text-silver-heading mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.65] text-[#A0A5AE] max-w-md">
                      {stage.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
