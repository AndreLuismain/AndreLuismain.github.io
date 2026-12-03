import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Network } from 'lucide-react';
import {
  TRANSLATIONS,
  type EducationItem,
  type Language,
} from '../data/i18n';
import { InteractiveTerm } from './InteractiveTerm';
import { TechBadge } from './TechBadge';

interface EducationSectionProps {
  lang: Language;
}

function EducationIcon({ type }: { type: EducationItem['icon'] }) {
  return type === 'graduation' ? (
    <GraduationCap className="h-5 w-5 text-sky-300" />
  ) : (
    <Network className="h-5 w-5 text-sky-300" />
  );
}

export function EducationSection({ lang }: EducationSectionProps) {
  const t = TRANSLATIONS[lang].education;

  return (
    <section id="formacao" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-sky-400">
            {t.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm text-slate-400 sm:text-base">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.items.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex flex-col justify-between rounded-2xl border border-blue-500/15 bg-[#0C1326]/90 p-6 backdrop-blur-xl shadow-[0_14px_40px_rgba(2,6,23,0.65)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/35"
            >
              <div>
                {/* Header: Circular Icon + Period Pill */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-400/30 bg-gradient-to-br from-blue-600/30 via-blue-500/20 to-sky-400/20 shadow-[0_0_20px_rgba(59,130,246,0.22)]">
                    <EducationIcon type={item.icon} />
                  </div>

                  <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 font-mono text-[11px] font-medium text-sky-200">
                    {item.period}
                  </span>
                </div>

                {/* Degree & Institution */}
                <h3 className="mt-5 text-lg font-bold tracking-tight text-white sm:text-xl">
                  {item.degree}
                </h3>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <InteractiveTerm
                    termKey={item.institutionTerm}
                    lang={lang}
                    className="text-blue-400 hover:text-sky-300"
                  >
                    {item.institution}
                  </InteractiveTerm>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-sky-400/75" />
                    {item.location}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-3.5 text-sm leading-relaxed text-slate-300/90">
                  {item.descriptionParts.map((part, i) =>
                    typeof part === 'string' ? (
                      <span key={i}>{part}</span>
                    ) : (
                      <InteractiveTerm
                        key={`${part.term}-${i}`}
                        termKey={part.term}
                        lang={lang}
                      >
                        {part.label ?? part.term}
                      </InteractiveTerm>
                    ),
                  )}
                </p>
              </div>

              {/* Highlights */}
              <div className="mt-6 flex flex-wrap gap-2 pb-2">
                {item.highlights.map((tag) => (
                  <TechBadge key={tag} label={tag} size="xs" />
                ))}
              </div>

              {/* Bottom Blue Gradient Accent Bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] rounded-b-2xl bg-gradient-to-r from-indigo-600 via-blue-500 to-sky-400 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
