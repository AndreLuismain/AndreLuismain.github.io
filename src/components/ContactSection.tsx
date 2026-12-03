import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CONTACTS, TRANSLATIONS, type Language } from '../data/i18n';
import { GitHubIcon, LinkedInIcon } from './Icons';

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const t = TRANSLATIONS[lang].contact;
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACTS.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = CONTACTS.email;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <footer
      id="contato"
      className="scroll-mt-20 border-t border-blue-500/15 bg-[#040712]/80 pt-20 pb-28 backdrop-blur-xl sm:pt-24 sm:pb-32"
    >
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
          <h2 className="mt-2.5 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300/90 sm:text-base">
            {t.subtitle}
          </p>

          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* GitHub */}
            <motion.a
              href={CONTACTS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group flex items-center justify-between rounded-2xl border border-blue-500/15 bg-[#0C1326]/90 px-5 py-4 transition-colors duration-200 hover:border-sky-400/45"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-blue-400/25 bg-blue-500/10 text-sky-300">
                  <GitHubIcon className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-slate-400">GitHub</p>
                  <p className="truncate font-mono text-xs font-medium text-slate-100 transition-colors group-hover:text-sky-300">
                    {CONTACTS.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300" />
            </motion.a>

            {/* LinkedIn */}
            <motion.a
              href={CONTACTS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group flex items-center justify-between rounded-2xl border border-blue-500/15 bg-[#0C1326]/90 px-5 py-4 transition-colors duration-200 hover:border-sky-400/45"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-blue-400/25 bg-blue-500/10 text-sky-300">
                  <LinkedInIcon className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-slate-400">
                    LinkedIn
                  </p>
                  <p className="truncate font-mono text-xs font-medium text-slate-100 transition-colors group-hover:text-sky-300">
                    {CONTACTS.linkedinHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300" />
            </motion.a>

            {/* Email + Animated Copy Button */}
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-blue-500/15 bg-[#0C1326]/90 px-5 py-4 transition-colors duration-200 hover:border-sky-400/45">
              <a
                href={`mailto:${CONTACTS.email}`}
                className="group flex min-w-0 flex-1 items-center gap-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-blue-400/25 bg-blue-500/10 text-sky-300">
                  <Mail className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-slate-400">
                    {t.emailLabel}
                  </p>
                  <p className="truncate font-mono text-xs font-medium text-slate-100 transition-colors group-hover:text-sky-300">
                    {CONTACTS.email}
                  </p>
                </div>
              </a>

              <motion.button
                type="button"
                onClick={handleCopyEmail}
                whileTap={{ scale: 0.96 }}
                aria-label={t.copyButton}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 font-mono text-[11px] font-semibold transition-all duration-200 ${
                  copied
                    ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.28)]'
                    : 'border-blue-400/25 bg-blue-500/10 text-sky-200 hover:border-sky-400/50 hover:bg-blue-500/20 hover:text-white'
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="inline-flex items-center gap-1"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>{t.copiedButton}</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="inline-flex items-center gap-1"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{t.copyButton}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-2 border-t border-blue-500/15 pt-7 font-mono text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>
              © {CONTACTS.copyrightYear} {CONTACTS.fullName} · {t.location}
            </p>
            <p>{t.builtWith}</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
