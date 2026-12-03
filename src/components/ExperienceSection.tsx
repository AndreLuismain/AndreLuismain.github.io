import { motion } from 'framer-motion';
import { Briefcase, Building2, FlaskConical } from 'lucide-react';
import {
  TRANSLATIONS,
  type ExperienceItem,
  type Language,
} from '../data/i18n';
import { InteractiveTerm } from './InteractiveTerm';
import { TechBadge } from './TechBadge';

interface ExperienceSectionProps {
  lang: Language;
}

function ExperienceIcon({ type }: { type: ExperienceItem['icon'] }) {
  switch (type) {
    case 'flask':
      return <FlaskConical className="h-5 w-5 text-[#E8D3B0]" />;
    case 'building':
      return <Building2 className="h-5 w-5 text-[#E8D3B0]" />;
    default:
      return <Briefcase className="h-5 w-5 text-[#E8D3B0]" />;
  }
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const t = TRANSLATIONS[lang].experience;

  return (
    <section id="experiencia" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#D6B98C]">
            {t.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#F7F5F0] sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm text-[#A1A1AA] sm:text-base">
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
              className={`group relative flex flex-col justify-between rounded-2xl border border-[#D6B98C]/[0.16] bg-[#16161A]/95 p-6 backdrop-blur-xl shadow-[0_14px_40px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D6B98C]/[0.45] ${
                index === 0 ? 'md:col-span-2' : ''
              }`}
            >
              <div>
                {/* Header: Circular Sand/Gold Icon + Period Pill */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D6B98C]/35 bg-gradient-to-br from-[#C9A461]/25 via-[#D6B98C]/15 to-[#F2DFB6]/10 shadow-[0_0_20px_rgba(214,185,140,0.16)]">
                    <ExperienceIcon type={item.icon} />
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
                      item.current
                        ? 'border-[#D6B98C]/40 bg-[#D6B98C]/15 text-[#F2DFB6]'
                        : 'border-[#D6B98C]/[0.18] bg-[#0B0B0D]/70 text-[#A1A1AA]'
                    }`}
                  >
                    {item.current && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#E8D3B0]"
                      />
                    )}
                    {item.period}
                  </span>
                </div>

                {/* Role & Institution with Interactive Popup */}
                <h3 className="mt-5 text-lg font-bold tracking-tight text-[#F7F5F0] sm:text-xl">
                  {item.role}
                </h3>
                <div className="mt-1 text-sm font-semibold text-[#D6B98C]">
                  <InteractiveTerm
                    termKey={item.institutionTerm}
                    lang={lang}
                    className="text-[#D6B98C] hover:text-[#F2DFB6]"
                  >
                    {item.institution}
                  </InteractiveTerm>
                </div>

                {/* Description with Interactive Terms */}
                <p className="mt-3.5 text-sm leading-relaxed text-[#A1A1AA]">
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

              {/* Competency / Stack Badges */}
              <div className="mt-6 flex flex-wrap gap-2 pb-2">
                {item.skills.map((skill) => (
                  <TechBadge key={skill} label={skill} size="xs" />
                ))}
              </div>

              {/* Bottom Sand/Gold Gradient Accent Bar (clipped to card radius without clipping popovers) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
              >
                <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#C9A461] via-[#D6B98C] to-[#F2DFB6] opacity-75 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
