import { STACK_GROUPS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function StackSection() {
  return (
    <section
      id="stack"
      className="scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-emerald-400/90">
            03 · Stack Principal
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-zinc-100 sm:text-3xl">
            Tecnologias &amp; Ferramentas
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {STACK_GROUPS.map((group, index) => (
            <Reveal key={group.title} delayMs={index * 60}>
              <div className="h-full rounded-xl border border-white/[0.08] bg-[#14171C] p-6">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-zinc-300">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-[#0D0F12] px-2.5 py-1 font-mono text-xs text-zinc-300 transition-colors duration-150 hover:border-white/[0.18] hover:text-zinc-100"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
