import { ArrowUpRight } from 'lucide-react';
import { RESEARCH } from '../data/portfolio';
import { Reveal } from './Reveal';

export function ResearchSection() {
  return (
    <section
      id="pesquisa"
      className="scroll-mt-24 border-t border-[#292E42] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7AA2F7]">
            02 · Pesquisa
          </p>

          <div className="mt-6 rounded-xl border border-[#292E42] bg-[#24283B] p-6 transition-colors duration-200 hover:border-[#414868] sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <span className="font-mono text-xs text-[#BB9AF7]">
                  {RESEARCH.tag}
                </span>
                <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#C0CAF5] sm:text-2xl">
                  {RESEARCH.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A9B1D6]">
                  {RESEARCH.summary}
                </p>
              </div>

              <a
                href={RESEARCH.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-[#292E42] bg-[#1A1B26] px-4 py-2 font-mono text-xs text-[#7AA2F7] transition-all duration-150 hover:border-[#7AA2F7]/60 hover:text-[#7DCFFF]"
              >
                <span>{RESEARCH.repoLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-[#292E42] pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {RESEARCH.specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#565F89]">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 text-sm text-[#C0CAF5]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
