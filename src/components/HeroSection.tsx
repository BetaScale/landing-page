import { ArrowRight } from "lucide-react";
import { HeroFigure } from "./HeroFigure";
import { Reveal } from "./MotionPrimitives";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 lg:pb-28"
    >
      {/* Subtle ambient top-edge technical grid that fades into the canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-technical-grid opacity-45"
        style={{
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 mb-6">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#7772E8]"
                  aria-hidden="true"
                />
                <p className="font-mono text-[11px] sm:text-[11.5px] font-medium tracking-[0.16em] uppercase text-[#8B919A]">
                  INDEPENDENT RESEARCH &amp; ENGINEERING
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1
                id="hero-heading"
                className="text-[44px] sm:text-[62px] lg:text-[72px] font-medium leading-[1.08] tracking-[-0.04em] text-silver-heading"
              >
                Scale beyond prototypes.
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[33rem] text-[16px] sm:text-[17.5px] leading-[1.68] tracking-[-0.005em] text-[#A0A5AE]">
                We research, engineer and build software systems designed for
                long-term value.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-md bg-[#F7F8F8] px-5 py-2.5 text-[14px] font-medium tracking-[-0.01em] text-[#08090A] transition-all duration-200 hover:bg-[#E4E6EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7772E8]"
                >
                  Explore our work
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#approach"
                  className="inline-flex items-center gap-2 rounded-md border border-[#24262A] bg-[#0F1011] surface-card-highlight px-5 py-2.5 text-[14px] font-medium tracking-[-0.01em] text-[#F7F8F8] transition-all duration-200 hover:border-[#34373D] hover:bg-[#141618] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7772E8]"
                >
                  Our approach
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <HeroFigure />
          </div>
        </div>
      </div>

      {/* Continuous architectural transition into Section 01 */}
      <div
        aria-hidden="true"
        className="mx-auto max-w-6xl px-6 sm:px-8 mt-16 sm:mt-20"
      >
        <div className="relative h-px w-full bg-gradient-to-r from-transparent via-[#24262A] to-transparent">
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rotate-45 border border-[#34373D] bg-[#08090A]" />
        </div>
      </div>
    </section>
  );
}
