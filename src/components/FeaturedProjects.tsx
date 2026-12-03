import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function FeaturedProjects() {
  return (
    <section
      id="projetos"
      className="scroll-mt-24 border-t border-[#292E42] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7AA2F7]">
                01 · Projetos em Destaque
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#C0CAF5] sm:text-3xl">
                Sistemas &amp; Arquitetura
              </h2>
            </div>
            <p className="font-mono text-xs text-[#565F89]">
              Decisões técnicas e código-fonte aberto
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 60} className="h-full">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col justify-between rounded-xl border border-[#292E42] bg-[#24283B] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#414868] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA2F7]"
              >
                {/* Top subtle Tokyo Night accent hairline on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#7AA2F7]/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#BB9AF7]">
                      {project.category}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#565F89] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7AA2F7]"
                    />
                  </div>

                  <h3 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.015em] text-[#C0CAF5] transition-colors group-hover:text-[#7AA2F7]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#A9B1D6]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#292E42] pt-4">
                  <ul
                    aria-label={`Tecnologias utilizadas em ${project.title}`}
                    className="flex flex-wrap gap-1.5"
                  >
                    {project.stack.slice(0, 4).map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-[#292E42] bg-[#1A1B26] px-2 py-0.5 font-mono text-[11px] text-[#7DCFFF] transition-colors group-hover:border-[#414868]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
