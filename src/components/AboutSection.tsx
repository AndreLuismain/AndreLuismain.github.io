import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../data/i18n';
import { InteractiveTerm } from './InteractiveTerm';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const t = TRANSLATIONS[lang].about;

  return (
    <section id="sobre" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#D6B98C]">
            {t.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#F7F5F0] sm:text-4xl">
            {t.title}
          </h2>

          {/* Main editorial card */}
          <div className="mt-8 rounded-2xl border border-[#D6B98C]/[0.16] bg-[#16161A]/90 p-6 backdrop-blur-xl shadow-[0_16px_48px_rgba(0,0,0,0.6)] transition-colors duration-300 hover:border-[#D6B98C]/35 sm:p-9">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D6B98C]/25 bg-[#D6B98C]/10 px-3 py-1 font-mono text-[11px] text-[#E8D3B0]">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#C9A461]" />
              <span>{t.hint}</span>
            </div>

            {lang === 'pt' ? (
              <div className="space-y-4 text-base leading-relaxed text-[#A1A1AA] sm:text-[17px]">
                <p>
                  Sou estudante de Sistemas de Informação no{' '}
                  <InteractiveTerm termKey="ICMC-USP" lang={lang} /> e
                  pesquisador de Iniciação Científica com bolsa{' '}
                  <InteractiveTerm termKey="FAPESP" lang={lang} />, investigando
                  arquiteturas de dados híbridas em PostgreSQL (relacional +
                  JSONB/GIN) e pipelines ETL em Java 21 para auditoria de bases
                  regulatórias da{' '}
                  <InteractiveTerm termKey="ANEEL" lang={lang} />.
                </p>
                <p>
                  Minha trajetória une base acadêmica rigorosa com experiência
                  real de mercado: concluí o curso Técnico em Redes de
                  Computadores no{' '}
                  <InteractiveTerm termKey="SENAI" lang={lang} /> e construí
                  disciplina operacional e comunicação assertiva atuando na{' '}
                  <InteractiveTerm termKey="Pellegrino" lang={lang} /> e no
                  atendimento especializado ao público no{' '}
                  <InteractiveTerm termKey="CREAS" lang={lang} />.
                </p>
              </div>
            ) : (
              <div className="space-y-4 text-base leading-relaxed text-[#A1A1AA] sm:text-[17px]">
                <p>
                  I am an Information Systems undergraduate at{' '}
                  <InteractiveTerm termKey="ICMC-USP" lang={lang} /> and an
                  Undergraduate Research Scholar funded by{' '}
                  <InteractiveTerm termKey="FAPESP" lang={lang} />, researching
                  hybrid PostgreSQL architectures (relational + JSONB/GIN) and
                  streaming Java 21 ETL pipelines for{' '}
                  <InteractiveTerm termKey="ANEEL" lang={lang} /> regulatory
                  data auditing.
                </p>
                <p>
                  My background pairs strong computer science foundations with
                  hands-on professional discipline: I completed a Technical
                  Degree in Computer Networks at{' '}
                  <InteractiveTerm termKey="SENAI" lang={lang} /> and developed
                  operational rigor and clear public communication working at{' '}
                  <InteractiveTerm termKey="Pellegrino" lang={lang} /> and{' '}
                  <InteractiveTerm termKey="CREAS" lang={lang} />.
                </p>
              </div>
            )}

            {/* Key Summary Strip */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#D6B98C]/[0.14] pt-6 sm:grid-cols-3">
              {t.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[#D6B98C]/[0.14] bg-[#0B0B0D]/75 px-4 py-3.5"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#E8D3B0]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
