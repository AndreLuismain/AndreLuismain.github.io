import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import { CONTACTS, TRANSLATIONS, type Language } from '../data/i18n';
import { TechBadge } from './TechBadge';

interface ResumeModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

export function ResumeModal({ open, lang, onClose }: ResumeModalProps) {
  const t = TRANSLATIONS[lang];
  const rm = t.resumeModal;

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#D6B98C]/35 bg-[#111114] shadow-[0_24px_70px_rgba(0,0,0,0.9),0_0_40px_rgba(214,185,140,0.12)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#D6B98C]/[0.16] bg-[#16161A] px-6 py-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D6B98C]">
                  {rm.title}
                </p>
                <h3
                  id="resume-modal-title"
                  className="mt-1 text-xl font-bold tracking-tight text-[#F7F5F0]"
                >
                  {CONTACTS.fullName}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#A1A1AA]">
                  {rm.subtitle}
                </p>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={onClose}
                aria-label={rm.closeButton}
                className="cursor-pointer rounded-lg border border-[#D6B98C]/20 bg-[#111114] p-2 text-[#A1A1AA] transition-colors hover:border-[#D6B98C]/45 hover:text-[#F7F5F0]"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            <div className="max-h-[68vh] space-y-6 overflow-y-auto px-6 py-5">
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D6B98C]">
                  {rm.summaryTitle}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {rm.summary}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D6B98C]">
                  {rm.experienceTitle}
                </h4>
                <ul className="mt-2.5 space-y-3">
                  {t.experience.items.map((exp) => (
                    <li
                      key={exp.id}
                      className="rounded-xl border border-[#D6B98C]/[0.14] bg-[#16161A] p-3.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-[#F7F5F0]">
                          {exp.role} —{' '}
                          <span className="text-[#E8D3B0]">
                            {exp.institution}
                          </span>
                        </p>
                        <span className="font-mono text-[11px] text-[#A1A1AA]">
                          {exp.period}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D6B98C]">
                  {rm.educationTitle}
                </h4>
                <ul className="mt-2.5 space-y-2.5">
                  {t.education.items.map((edu) => (
                    <li
                      key={edu.id}
                      className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-[#D6B98C]/[0.14] bg-[#16161A] px-3.5 py-3"
                    >
                      <p className="text-sm font-semibold text-[#F7F5F0]">
                        {edu.degree}{' '}
                        <span className="font-normal text-[#E8D3B0]">
                          · {edu.institution}
                        </span>
                      </p>
                      <span className="font-mono text-[11px] text-[#A1A1AA]">
                        {edu.period}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D6B98C]">
                  {rm.stackTitle}
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {rm.stackItems.map((tech) => (
                    <TechBadge key={tech} label={tech} size="xs" />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D6B98C]/[0.14] bg-[#16161A] px-6 py-4">
              <span className="font-mono text-xs text-[#A1A1AA]">
                {CONTACTS.email}
              </span>
              <div className="flex items-center gap-2.5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={onClose}
                  className="cursor-pointer rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold text-[#A1A1AA] transition-colors hover:bg-white/[0.06] hover:text-[#F7F5F0]"
                >
                  {rm.closeButton}
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => window.print()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#C9A461] via-[#D6B98C] to-[#F2DFB6] px-4 py-2 text-xs font-bold text-[#0B0B0D] shadow-[0_0_18px_rgba(214,185,140,0.35)]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>{rm.printButton}</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
