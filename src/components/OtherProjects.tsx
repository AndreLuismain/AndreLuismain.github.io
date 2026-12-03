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
              className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400"
            >
              Outros Projetos &amp; Fundamentos
            </h3>
            <span className="hidden font-mono text-xs text-zinc-600 sm:inline">
              {OTHER_PROJECTS.length} repositórios selecionados
            </span>
          </div>

          <ul className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
            {OTHER_PROJECTS.map((item) => (
              <li key={item.title}>
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-1.5 py-4 transition-colors duration-150 hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-3 sm:-mx-3 sm:rounded-lg"
                >
                  <div className="min-w-0 flex-1">
                    <span className="text-sm font-medium text-zinc-100 transition-colors group-hover:text-white">
                      {item.title}
                    </span>
                    <span
                      className="mx-2 hidden text-zinc-600 sm:inline"
                      aria-hidden="true"
                    >
                      —
                    </span>
                    <span className="block text-sm text-zinc-400 sm:inline">
                      {item.description}
                    </span>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-zinc-500 transition-colors group-hover:text-emerald-400">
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
