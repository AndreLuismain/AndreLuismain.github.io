import { TIMELINE } from '../data/portfolio';
import { Reveal } from './Reveal';

export function TimelineSection() {
  return (
    <section
      id="trajetoria"
      className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-emerald-400/90">
            04 · Trajetória
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-zinc-100 sm:text-3xl">
            Formação Acadêmica &amp; Pesquisa
          </h2>
        </Reveal>

        <ol className="relative mt-10 ml-2 space-y-10 border-l border-white/[0.1] pl-7 sm:pl-9">
          {TIMELINE.map((entry, index) => (
            <li key={entry.role} className="relative">
              <Reveal delayMs={index * 60}>
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[33px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full sm:-left-[41px] ${
                    entry.current
                      ? 'bg-emerald-400/20 ring-4 ring-[#0A0A0A]'
                      : 'bg-[#0A0A0A] ring-4 ring-[#0A0A0A]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      entry.current
                        ? 'bg-emerald-400'
                        : 'border border-zinc-500 bg-[#14171C]'
                    }`}
                  />
                </span>

                <div className="max-w-3xl">
                  <time className="font-mono text-xs text-zinc-400">
                    {entry.period}
                  </time>
                  <h3 className="mt-1.5 text-base font-semibold tracking-[-0.01em] text-zinc-100 sm:text-lg">
                    {entry.role}{' '}
                    <span className="font-normal text-zinc-400">
                      — {entry.organization}
                    </span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {entry.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
