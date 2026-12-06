"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import {
  AgentsServicesFigure,
  CloudInfrastructureFigure,
  CoreAiMlFigure,
  ModelOptimisationFigure,
} from "./ResearchDomainFigures";

interface DomainItem {
  index: string;
  figLabel: string;
  title: string;
  description: string;
  tags: readonly string[];
}

const DOMAINS: readonly DomainItem[] = [
  {
    index: "01",
    figLabel: "FIG 3.1",
    title: "Core AI/ML research",
    description:
      "Understanding how models learn, reason and generalise.",
    tags: ["Architectures", "Training", "Reasoning"],
  },
  {
    index: "02",
    figLabel: "FIG 3.2",
    title: "Cloud infrastructure",
    description:
      "Systems that run intelligent workloads reliably at any scale.",
    tags: ["Orchestration", "Scaling", "Reliability"],
  },
  {
    index: "03",
    figLabel: "FIG 3.3",
    title: "Model optimisation",
    description:
      "Getting the same capability from smaller, faster, cheaper models.",
    tags: ["Quantisation", "Distillation", "Inference"],
  },
  {
    index: "04",
    figLabel: "FIG 3.4",
    title: "Agents for backend and web services",
    description:
      "Agents that operate real APIs, databases and web interfaces safely.",
    tags: ["Tool use", "Memory", "Orchestration"],
  },
];

const AUTOPLAY_MS = 7000;
const SCROLL_IDLE_MS = 1200;
const DEAD_ZONE = 0.08;
const HYSTERESIS = 0.015;
const NAV_HEIGHT_PX = 64;

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val));
}

function DomainFigure({
  index,
  active,
}: {
  index: number;
  active: boolean;
}) {
  if (index === 0) return <CoreAiMlFigure active={active} />;
  if (index === 1) return <CloudInfrastructureFigure active={active} />;
  if (index === 2) return <ModelOptimisationFigure active={active} />;
  return <AgentsServicesFigure active={active} />;
}

function MobileDomainCard({
  domain,
  index,
  prefersReduced,
}: {
  domain: DomainItem;
  index: number;
  prefersReduced: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { amount: 0.2 });

  return (
    <div ref={cardRef} className="py-10">
      <div className="flex items-baseline gap-3 mb-2">
        <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#8C87FF]">
          {domain.index}
        </span>
        <h3 className="text-[20px] font-medium tracking-[-0.02em] text-silver-heading">
          {domain.title}
        </h3>
      </div>

      <p className="text-[14.5px] leading-[1.65] text-[#A0A5AE] mb-4 max-w-lg">
        {domain.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {domain.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[11px] px-2.5 py-1 rounded border border-[#24262A] bg-[#0F1011] text-[#A0A5AE]"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="relative rounded-lg border border-[#24262A] bg-[#0B0C0E] p-5 overflow-hidden">
        <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 w-2 h-2 border-t border-l border-[#3A3E48]" />
        <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 w-2 h-2 border-t border-r border-[#3A3E48]" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 w-2 h-2 border-b border-l border-[#3A3E48]" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 w-2 h-2 border-b border-r border-[#3A3E48]" />

        <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#737984] mb-3">
          {domain.figLabel}
        </p>
        <DomainFigure index={index} active={!prefersReduced && isInView} />
      </div>
    </div>
  );
}

export function ResearchDomainsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIndexRef = useRef(0);

  const isInView = useInView(sectionRef, { amount: 0.15 });
  const prefersReduced = Boolean(useReducedMotion());

  const [activeIndex, setActiveIndex] = useState(0);
  const [hasChangedDomain, setHasChangedDomain] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [timerEpoch, setTimerEpoch] = useState(0);

  const selectDomain = useCallback((nextIdx: number) => {
    activeIndexRef.current = nextIdx;
    setActiveIndex(nextIdx);
    setHasChangedDomain(true);
    setTimerEpoch((e) => e + 1);
  }, []);

  // Desktop (>= 1024px) passive scroll boundary listener:
  // Scroll ONLY sets active domain when crossing a boundary (never drives animation progress).
  useEffect(() => {
    let rafId = 0;
    let idleTimeout: number | undefined;
    let lastScrollY = window.scrollY;

    const checkScrollBoundary = () => {
      rafId = 0;
      if (window.innerWidth < 1024) return;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const travel = rect.height - (window.innerHeight - NAV_HEIGHT_PX);
      if (travel <= 0) return;

      const raw = clamp((NAV_HEIGHT_PX - rect.top) / travel, 0, 1);
      const p = clamp((raw - DEAD_ZONE) / (1 - DEAD_ZONE * 2), 0, 1);

      const current = activeIndexRef.current;
      let next = Math.min(DOMAINS.length - 1, Math.floor(p * DOMAINS.length));

      if (Math.abs(next - current) === 1) {
        const boundary = Math.max(next, current) / DOMAINS.length;
        if (Math.abs(p - boundary) < HYSTERESIS) {
          next = current;
        }
      }

      if (next !== current) {
        selectDomain(next);
      }
    };

    const onScroll = () => {
      if (window.innerWidth >= 1024 && Math.abs(window.scrollY - lastScrollY) > 0) {
        lastScrollY = window.scrollY;
        setIsScrolling(true);
        if (idleTimeout) window.clearTimeout(idleTimeout);
        idleTimeout = window.setTimeout(() => {
          setIsScrolling(false);
        }, SCROLL_IDLE_MS);
      }

      if (!rafId) {
        rafId = window.requestAnimationFrame(checkScrollBoundary);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (idleTimeout) window.clearTimeout(idleTimeout);
    };
  }, [selectDomain]);

  // Autoplay timer (7s) — never scrolls the page; pauses on scroll, hover, focus, out-of-view, or reduced motion
  const isAutoplayRunning = Boolean(
    isInView && !isHovered && !isFocused && !isScrolling && !prefersReduced
  );

  useEffect(() => {
    if (!isAutoplayRunning) return;

    const timeout = window.setTimeout(() => {
      const next = (activeIndexRef.current + 1) % DOMAINS.length;
      selectDomain(next);
    }, AUTOPLAY_MS);

    return () => window.clearTimeout(timeout);
  }, [isAutoplayRunning, activeIndex, timerEpoch, selectDomain]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
      let nextIdx: number | null = null;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        nextIdx = (idx + 1) % DOMAINS.length;
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        nextIdx = (idx - 1 + DOMAINS.length) % DOMAINS.length;
      } else if (e.key === "Home") {
        nextIdx = 0;
      } else if (e.key === "End") {
        nextIdx = DOMAINS.length - 1;
      }

      if (nextIdx !== null) {
        e.preventDefault();
        tabRefs.current[nextIdx]?.focus();
        selectDomain(nextIdx);
      }
    },
    [selectDomain]
  );

  const activeDomain = DOMAINS[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="domains"
      aria-labelledby="domains-heading"
      className="relative border-b border-[#24262A]/80 scroll-mt-16 lg:h-[265vh]"
    >
      {/* Desktop Sticky Viewport Container (>= 1024px) */}
      <div
        className="hidden lg:flex lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] flex-col justify-center"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setIsFocused(false);
          }
        }}
      >
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 py-8">
          {/* Section Header */}
          <div className="flex flex-row items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#737984] mb-2.5">
                03 / RESEARCH DOMAINS
              </p>
              <h2
                id="domains-heading"
                className="text-[36px] xl:text-[40px] font-medium leading-[1.15] tracking-[-0.03em] text-silver-heading"
              >
                Where the research goes.
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-[1.6] text-[#A0A5AE]">
              The problems we study, from model internals to the systems that
              run them.
            </p>
          </div>

          {/* Two-Column Interactive Stage */}
          <div className="grid grid-cols-12 gap-10 items-stretch">
            {/* Left Column (~40%): Vertical Tab List */}
            <div
              role="tablist"
              aria-label="Research domains"
              aria-orientation="vertical"
              className="col-span-5 flex flex-col border-t border-[#24262A]"
            >
              {DOMAINS.map((domain, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={domain.index}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`domain-tab-${domain.index}`}
                    aria-selected={isActive}
                    aria-controls={`domain-panel-${domain.index}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => selectDomain(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`relative text-left py-5 pr-4 border-b border-[#24262A] transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#7772E8] ${
                      isActive ? "opacity-100" : "opacity-50 hover:opacity-80"
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-[11px] font-medium tracking-[0.14em] shrink-0 transition-colors ${
                          isActive ? "text-[#8C87FF]" : "text-[#737984]"
                        }`}
                      >
                        {domain.index}
                      </span>
                      <span
                        className={`text-[20px] xl:text-[21px] font-medium tracking-[-0.02em] transition-colors ${
                          isActive ? "text-[#F7F8F8]" : "text-[#A0A5AE]"
                        }`}
                      >
                        {domain.title}
                      </span>
                    </div>

                    {isActive && (
                      <div className="mt-2.5 pl-8">
                        <p className="text-[14px] leading-[1.6] text-[#A0A5AE] mb-3.5">
                          {domain.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {domain.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[11px] px-2.5 py-0.5 rounded border border-[#24262A] bg-[#0F1011] text-[#A0A5AE]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Time-based 7s violet progress line on active row */}
                    {isActive && (
                      <span
                        key={`prog-${activeIndex}-${timerEpoch}-${isAutoplayRunning ? "run" : "pause"}`}
                        aria-hidden="true"
                        className={`absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#8C87FF] origin-left ${
                          prefersReduced
                            ? "scale-x-100"
                            : isAutoplayRunning
                              ? "bs-domain-progress-7s"
                              : "scale-x-0"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Column (~60%): Large Framed Panel */}
            <div
              role="tabpanel"
              id={`domain-panel-${activeDomain.index}`}
              aria-labelledby={`domain-tab-${activeDomain.index}`}
              className="col-span-7 relative rounded-lg border border-[#24262A] bg-[#0B0C0E] surface-card-highlight p-8 xl:p-10 flex flex-col justify-between min-h-[430px] max-h-[540px] overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(30deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 44px), repeating-linear-gradient(-30deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 44px)",
                  maskImage:
                    "radial-gradient(ellipse 75% 75% at 50% 50%, black 25%, transparent 100%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 75% 75% at 50% 50%, black 25%, transparent 100%)",
                }}
              />

              <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-[#3A3E48]" />
              <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 w-2.5 h-2.5 border-t border-r border-[#3A3E48]" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 w-2.5 h-2.5 border-b border-l border-[#3A3E48]" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 w-2.5 h-2.5 border-b border-r border-[#3A3E48]" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#737984]">
                  {activeDomain.figLabel}
                </span>
              </div>

              <div className="relative z-10 flex-1 flex items-center justify-center py-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDomain.index}
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0, y: 10, scale: 0.97 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      prefersReduced
                        ? undefined
                        : { opacity: 0, y: -6, scale: 0.98 }
                    }
                    transition={{
                      duration: prefersReduced ? 0 : 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="w-full"
                  >
                    <DomainFigure
                      index={activeIndex}
                      active={!prefersReduced}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="relative z-10 flex items-center justify-between">
                <span
                  aria-hidden={hasChangedDomain}
                  className={`font-mono text-[10.5px] tracking-[0.18em] uppercase text-[#737984] transition-opacity duration-500 ${
                    hasChangedDomain || prefersReduced
                      ? "opacity-0"
                      : "opacity-100"
                  }`}
                >
                  SCROLL
                </span>
                <span className="font-mono text-[11px] tracking-[0.12em] text-[#525761]">
                  {activeDomain.index} / 04
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Layout (< 1024px): Stacked vertically, no pinning, no scroll logic */}
      <div className="lg:hidden py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#737984] mb-3">
                03 / RESEARCH DOMAINS
              </p>
              <h2 className="text-[30px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.03em] text-silver-heading">
                Where the research goes.
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-[1.65] text-[#A0A5AE]">
              The problems we study, from model internals to the systems that
              run them.
            </p>
          </div>

          <div className="flex flex-col divide-y divide-[#24262A] border-t border-b border-[#24262A]">
            {DOMAINS.map((domain, idx) => (
              <MobileDomainCard
                key={domain.index}
                domain={domain}
                index={idx}
                prefersReduced={prefersReduced}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
