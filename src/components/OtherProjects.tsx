import { ArrowUpRight } from 'lucide-react';
import { OTHER_PROJECTS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function OtherProjects() {
  return (
    <section
      aria-labelledby="outros-projetos-heading"
      className="pb-20 sm:pb-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h3
              id="outros-projetos-heading"
              className="font-mono text-xs uppercase tracking-[0.14em] text-[#BB9AF7]"
            >
              Outros Projetos &amp; Fundamentos
            </h3>
            <span className="hidden font-mono text-xs text-[#565F89] sm:inline">
              {OTHER_PROJECTS.length} repositórios selecionados
            </span>
          </div>

          <ul className="divide-y divide-[#292E42] border-y border-[#292E42]">
            {OTHER_PROJECTS.map((item) => (
              <li key={item.title}>
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-1.5 py-4 transition-colors duration-150 hover:bg-[#24283B]/70 sm:-mx-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:rounded-lg sm:px-3"
                >
                  <div className="min-w-0 flex-1">
                    <span className="text-sm font-medium text-[#C0CAF5] transition-colors group-hover:text-[#7AA2F7]">
                      {item.title}
                    </span>
                    <span
                      className="mx-2 hidden text-[#565F89] sm:inline"
                      aria-hidden="true"
                    >
                      —
                    </span>
                    <span className="block text-sm text-[#A9B1D6] sm:inline">
                      {item.description}
                    </span>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-[#565F89] transition-colors group-hover:text-[#7DCFFF]">
                    <span className="sm:sr-only">Abrir repositório</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
