import { ArrowUpRight } from 'lucide-react';
import { RESEARCH } from '../data/portfolio';
import { Reveal } from './Reveal';

export function ResearchSection() {
  return (
    <section
      id="pesquisa"
      className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-emerald-400/90">
            02 · Pesquisa
          </p>

          <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#14171C] p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <span className="font-mono text-xs text-zinc-400">
                  {RESEARCH.tag}
                </span>
                <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-zinc-100 sm:text-2xl">
                  {RESEARCH.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {RESEARCH.summary}
                </p>
              </div>

              <a
                href={RESEARCH.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-white/[0.1] bg-white/[0.03] px-4 py-2 font-mono text-xs text-zinc-200 transition-all duration-150 hover:border-emerald-500/40 hover:bg-emerald-500/[0.06] hover:text-emerald-300"
              >
                <span>{RESEARCH.repoLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-white/[0.06] pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {RESEARCH.specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 text-sm text-zinc-200">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
