import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CONTACTS, TRANSLATIONS, type Language } from '../data/i18n';
import { useTypewriter } from '../hooks/useTypewriter';
import { GitHubIcon, LinkedInIcon } from './Icons';

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const t = TRANSLATIONS[lang].contact;
  const [copied, setCopied] = useState(false);

  const animatedHeadline = useTypewriter({
    phrases: t.phrases,
    resetKey: `contact-${lang}`,
    typeSpeedMs: 52,
    deleteSpeedMs: 28,
    pauseMs: 2100,
  });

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
      className="scroll-mt-16 border-t border-[#D6B98C]/[0.14] bg-[#0B0B0D]/90 pt-20 pb-28 backdrop-blur-xl sm:pt-24 lg:pb-16"
    >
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

          {/* Animated Dynamic Typewriter Headline */}
          <h2
            aria-live="polite"
            className="mt-3 flex min-h-[4.25rem] flex-wrap items-center py-1 text-3xl font-bold leading-[1.28] tracking-tight text-[#F7F5F0] sm:min-h-[4.75rem] sm:text-4xl lg:text-5xl"
          >
            <span className="inline-block bg-gradient-to-r from-[#F7F5F0] via-[#E8D3B0] to-[#D6B98C] bg-clip-text py-1.5 leading-[1.28] text-transparent">
              {animatedHeadline}
            </span>
            <span
              aria-hidden="true"
              className="animate-cursor-blink ml-1.5 inline-block h-8 w-[3px] shrink-0 rounded-full bg-[#C9A461] sm:h-10"
            />
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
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
              className="group flex items-center justify-between rounded-2xl border border-[#D6B98C]/[0.16] bg-[#16161A] px-5 py-4 transition-colors duration-200 hover:border-[#D6B98C]/[0.45]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D6B98C]/25 bg-[#D6B98C]/10 text-[#E8D3B0]">
                  <GitHubIcon className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#A1A1AA]">GitHub</p>
                  <p className="truncate font-mono text-xs font-medium text-[#F7F5F0] transition-colors group-hover:text-[#F2DFB6]">
                    {CONTACTS.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F2DFB6]" />
            </motion.a>

            {/* LinkedIn */}
            <motion.a
              href={CONTACTS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group flex items-center justify-between rounded-2xl border border-[#D6B98C]/[0.16] bg-[#16161A] px-5 py-4 transition-colors duration-200 hover:border-[#D6B98C]/[0.45]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D6B98C]/25 bg-[#D6B98C]/10 text-[#E8D3B0]">
                  <LinkedInIcon className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#A1A1AA]">
                    LinkedIn
                  </p>
                  <p className="truncate font-mono text-xs font-medium text-[#F7F5F0] transition-colors group-hover:text-[#F2DFB6]">
                    {CONTACTS.linkedinHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F2DFB6]" />
            </motion.a>

            {/* Email + Animated Copy Button */}
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#D6B98C]/[0.16] bg-[#16161A] px-5 py-4 transition-colors duration-200 hover:border-[#D6B98C]/[0.45]">
              <a
                href={`mailto:${CONTACTS.email}`}
                className="group flex min-w-0 flex-1 items-center gap-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D6B98C]/25 bg-[#D6B98C]/10 text-[#E8D3B0]">
                  <Mail className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#A1A1AA]">
                    {t.emailLabel}
                  </p>
                  <p className="truncate font-mono text-xs font-medium text-[#F7F5F0] transition-colors group-hover:text-[#F2DFB6]">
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
                    ? 'border-[#F2DFB6]/60 bg-gradient-to-r from-[#C9A461] to-[#F2DFB6] text-[#0B0B0D] shadow-[0_0_18px_rgba(214,185,140,0.4)]'
                    : 'border-[#D6B98C]/30 bg-[#D6B98C]/10 text-[#E8D3B0] hover:border-[#D6B98C]/60 hover:bg-[#D6B98C]/20 hover:text-[#F2DFB6]'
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

          <div className="mt-14 flex flex-col items-start justify-between gap-2 border-t border-[#D6B98C]/[0.12] pt-7 font-mono text-xs text-[#A1A1AA]/75 sm:flex-row sm:items-center">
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
