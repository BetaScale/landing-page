import { ArrowUpRight } from "lucide-react";
import { SELECTED_PROJECTS, type ProjectStatus } from "@/data/projects";
import { Reveal } from "./MotionPrimitives";

const STATUS_DOT: Record<ProjectStatus, string> = {
  "Active Research": "bg-[#7772E8]",
  "In Development": "bg-[#A0A5AE]",
  "Open Source": "bg-[#F7F8F8]",
  Experimental: "bg-[#737984]",
};

export function SelectedWorkSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-24 sm:py-28 border-b border-[#24262A]/80 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#737984] mb-3">
                02 / SELECTED WORK
              </p>
              <h2
                id="projects-heading"
                className="text-[30px] sm:text-[36px] lg:text-[40px] font-medium leading-[1.15] tracking-[-0.03em] text-silver-heading"
              >
                Research, systems &amp; repositories.
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-[1.6] text-[#A0A5AE]">
              Ongoing investigations, infrastructure primitives, and open
              engineering work.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SELECTED_PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05}>
              <article className="group h-full flex flex-col justify-between rounded-lg border border-[#24262A] bg-[#0F1011] surface-card-highlight p-7 sm:p-8 transition-all duration-200 hover:border-[#34373D] hover:bg-[#141618]">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#737984]">
                      {project.id} · {project.category}
                    </span>

                    <span className="inline-flex items-center gap-2 rounded-full border border-[#24262A] bg-[#08090A] px-2.5 py-1 font-mono text-[11px] text-[#A0A5AE]">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[project.status]}`}
                        aria-hidden="true"
                      />
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-[19px] font-medium tracking-[-0.015em] text-silver-heading mb-3">
                    {project.name}
                  </h3>

                  <p className="text-[15px] leading-[1.65] text-[#A0A5AE]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-[#24262A]/80 flex items-center justify-between">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#A0A5AE] group-hover:text-[#F7F8F8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7772E8] rounded-sm"
                  >
                    {project.linkLabel}
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
