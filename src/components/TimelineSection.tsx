import { TIMELINE } from '../data/portfolio';
import { Reveal } from './Reveal';

export function TimelineSection() {
  return (
    <section
      id="trajetoria"
      className="scroll-mt-24 border-t border-[#292E42] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7AA2F7]">
            04 · Trajetória
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#C0CAF5] sm:text-3xl">
            Formação Acadêmica &amp; Pesquisa
          </h2>
        </Reveal>

        <ol className="relative mt-10 ml-2 space-y-10 border-l border-[#292E42] pl-7 sm:pl-9">
          {TIMELINE.map((entry, index) => (
            <li key={entry.role} className="relative">
              <Reveal delayMs={index * 60}>
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[33px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full sm:-left-[41px] ${
                    entry.current
                      ? 'bg-[#9ECE6A]/20 ring-4 ring-[#1A1B26]'
                      : 'bg-[#1A1B26] ring-4 ring-[#1A1B26]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      entry.current
                        ? 'bg-[#9ECE6A]'
                        : 'border border-[#7AA2F7] bg-[#24283B]'
                    }`}
                  />
                </span>

                <div className="max-w-3xl">
                  <time className="font-mono text-xs text-[#565F89]">
                    {entry.period}
                  </time>
                  <h3 className="mt-1.5 text-base font-semibold tracking-[-0.01em] text-[#C0CAF5] sm:text-lg">
                    {entry.role}{' '}
                    <span className="font-normal text-[#BB9AF7]">
                      — {entry.organization}
                    </span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A9B1D6]">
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
