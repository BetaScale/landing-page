import {
  EngineeringFigure,
  InnovationFigure,
  ProductsFigure,
  ResearchFigure,
} from "./FocusFigures";
import { FocusCard, Reveal } from "./MotionPrimitives";

const FOCUS_AREAS = [
  {
    figLabel: "FIG 0.1",
    id: "research",
    title: "Research",
    description:
      "LLMs, agent reasoning, emerging technologies and applied research.",
    Figure: ResearchFigure,
  },
  {
    figLabel: "FIG 0.2",
    id: "engineering",
    title: "Engineering",
    description:
      "Backend systems, cloud infrastructure, distributed systems and software architecture.",
    Figure: EngineeringFigure,
  },
  {
    figLabel: "FIG 0.3",
    id: "products",
    title: "Products",
    description:
      "Long-term software products, developer tools and intelligent systems.",
    Figure: ProductsFigure,
  },
  {
    figLabel: "FIG 0.4",
    id: "innovation",
    title: "Innovation",
    description:
      "Exploration of new technical possibilities and experimental technologies.",
    Figure: InnovationFigure,
  },
] as const;

export function FocusAreasSection() {
  return (
    <section
      id="research"
      aria-labelledby="focus-heading"
      className="pt-20 pb-24 sm:pt-24 sm:pb-28 border-b border-[#24262A]/80 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#737984] mb-3">
                01 / FOCUS AREAS
              </p>
              <h2
                id="focus-heading"
                className="text-[30px] sm:text-[36px] lg:text-[40px] font-medium leading-[1.15] tracking-[-0.03em] text-silver-heading"
              >
                Disciplines built to compound.
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-[1.65] text-[#A0A5AE]">
              Research-driven engineering for long-term software products.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-[#24262A]">
          {FOCUS_AREAS.map((area, idx) => {
            const Figure = area.Figure;

            // Open-column hairline dividers:
            // - Mobile (1 col): bottom border on items 0..2
            // - Tablet (2 cols): right border on even items (0,2), bottom border on top row (0,1)
            // - Desktop (4 cols): right border on items 0..2, no bottom border
            const dividerClasses = [
              idx < 2 ? "border-b lg:border-b-0" : "",
              idx === 2 ? "border-b md:border-b-0" : "",
              idx % 2 === 0 ? "md:border-r" : "",
              idx < 3 ? "lg:border-r" : "",
              "border-[#24262A]",
            ]
              .filter(Boolean)
              .join(" ");

            const paddingClasses =
              idx === 0
                ? "md:pl-0 md:pr-7 lg:pl-0 lg:pr-6"
                : idx === 1
                  ? "md:pl-7 md:pr-0 lg:px-6"
                  : idx === 2
                    ? "md:pl-0 md:pr-7 lg:px-6"
                    : "md:pl-7 md:pr-0 lg:pl-6 lg:pr-0";

            return (
              <FocusCard
                key={area.figLabel}
                id={area.id === "products" ? "products" : undefined}
                className={`bs-focus-card group flex flex-col py-8 ${paddingClasses} scroll-mt-20 outline-none focus-visible:ring-1 focus-visible:ring-[#7772E8]/60 ${dividerClasses}`}
              >
                <Reveal delay={idx * 0.05} className="flex flex-col">
                  <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#737984] mb-6">
                    {area.figLabel}
                  </p>

                  <div className="my-2 h-[250px] sm:h-[270px] w-full flex items-center justify-center">
                    <Figure />
                  </div>

                  <div className="mt-6">
                    <h3 className="text-[18px] sm:text-[19px] font-medium tracking-[-0.02em] text-silver-heading mb-2.5">
                      {area.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.65] text-[#A0A5AE]">
                      {area.description}
                    </p>
                  </div>
                </Reveal>
              </FocusCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
