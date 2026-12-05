import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "./MotionPrimitives";

const APPROACH_STEPS = [
  {
    step: "01",
    text: "Research real technical problems.",
  },
  {
    step: "02",
    text: "Explore and validate possible solutions.",
  },
  {
    step: "03",
    text: "Design robust software systems.",
  },
  {
    step: "04",
    text: "Engineer and refine products for long-term value.",
  },
] as const;

export function ApproachContactSection() {
  return (
    <section
      id="about"
      aria-labelledby="approach-heading"
      className="py-24 sm:py-28 border-b border-[#24262A]/80 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
          {/* Approach column */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#737984] mb-3">
                03 / APPROACH
              </p>
              <h2
                id="approach-heading"
                className="text-[30px] sm:text-[36px] lg:text-[40px] font-medium leading-[1.15] tracking-[-0.03em] text-silver-heading mb-10"
              >
                Built with research. Engineered for the long term.
              </h2>
            </Reveal>

            <ol className="divide-y divide-[#24262A] border-y border-[#24262A]">
              {APPROACH_STEPS.map((item, idx) => (
                <li key={item.step} className="py-5">
                  <Reveal delay={idx * 0.04}>
                    <div className="flex items-baseline gap-6">
                      <span className="font-mono text-[12px] font-medium text-[#737984] shrink-0">
                        {item.step}
                      </span>
                      <span className="text-[15px] sm:text-[16px] leading-[1.6] text-[#F7F8F8]">
                        {item.text}
                      </span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {/* Contact CTA column */}
          <div id="contact" className="lg:col-span-5 scroll-mt-24">
            <Reveal delay={0.1}>
              <div className="rounded-lg border border-[#24262A] bg-[#0F1011] surface-card-highlight p-8 sm:p-10">
                <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#737984] mb-4">
                  04 / CONTACT
                </p>

                <h3 className="text-[24px] sm:text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-silver-heading mb-4">
                  Let&apos;s build something meaningful.
                </h3>

                <p className="text-[15px] leading-[1.65] text-[#A0A5AE] mb-8">
                  Interested in collaborating on applied research, systems
                  architecture, or long-term software products? Reach out
                  directly.
                </p>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                  <a
                    href="mailto:contact@betascale.org"
                    className="inline-flex items-center justify-between rounded-md bg-[#F7F8F8] px-4 py-3 text-[14px] font-medium text-[#08090A] transition-colors duration-200 hover:bg-[#E2E4E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7772E8]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Mail className="w-4 h-4" />
                      contact@betascale.org
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <a
                    href="https://github.com/betascale"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-md border border-[#24262A] bg-[#141618] px-4 py-3 text-[14px] font-medium text-[#F7F8F8] transition-colors duration-200 hover:border-[#3A3E45] hover:bg-[#191B1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7772E8]"
                  >
                    <span className="font-mono text-[13px]">
                      github.com/betascale
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#A0A5AE]" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
