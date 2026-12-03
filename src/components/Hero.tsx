import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CONTACTS, TRANSLATIONS, type Language } from '../data/i18n';
import { GitHubIcon, LinkedInIcon } from './Icons';

interface HeroProps {
  lang: Language;
}

export function Hero({ lang }: HeroProps) {
  const t = TRANSLATIONS[lang].hero;
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  // Reset typewriter cleanly when switching language
  useEffect(() => {
    setRoleIndex(0);
    setCharCount(0);
    setDeleting(false);
  }, [lang]);

  useEffect(() => {
    const currentRole = t.roles[roleIndex % t.roles.length];
    let timeoutId: number;

    if (!deleting && charCount < currentRole.length) {
      timeoutId = window.setTimeout(() => setCharCount((c) => c + 1), 58);
    } else if (!deleting && charCount === currentRole.length) {
      timeoutId = window.setTimeout(() => setDeleting(true), 1750);
    } else if (deleting && charCount > 0) {
      timeoutId = window.setTimeout(() => setCharCount((c) => c - 1), 32);
    } else {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % t.roles.length);
    }

    return () => window.clearTimeout(timeoutId);
  }, [charCount, deleting, roleIndex, t.roles]);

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
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  const typedText = t.roles[roleIndex % t.roles.length].slice(0, charCount);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center py-14 sm:py-20"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-sky-400/20 bg-blue-500/10 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
            </span>
            <span className="font-mono text-xs text-sky-200">
              {t.availability}
            </span>
          </div>

          {/* Cyan Greeting */}
          <p className="mt-7 font-mono text-sm font-medium tracking-wide text-sky-400 sm:text-base">
            {t.greeting}
          </p>

          {/* Main Name */}
          <h1 className="mt-2 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            {CONTACTS.fullName}
          </h1>

          {/* Rotating Typewriter Subtitle */}
          <div
            aria-live="polite"
            className="mt-4 flex min-h-[2.25rem] items-center font-mono text-lg font-medium text-blue-300 sm:min-h-[2.5rem] sm:text-2xl"
          >
            <span className="mr-2 text-sky-400/80" aria-hidden="true">
              &gt;
            </span>
            <span className="bg-gradient-to-r from-blue-300 via-sky-300 to-blue-200 bg-clip-text text-transparent">
              {typedText}
            </span>
            <span
              aria-hidden="true"
              className="animate-cursor-blink ml-1 inline-block h-6 w-[2.5px] rounded-full bg-sky-400 sm:h-7"
            />
          </div>

          {/* Concise 2-line description */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-[17px]">
            {t.description}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <motion.a
              href="#projetos"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_26px_rgba(59,130,246,0.45)] transition-shadow duration-200 hover:shadow-[0_0_34px_rgba(56,189,248,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <span>{t.primaryCta}</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </motion.a>

            <motion.a
              href={CONTACTS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-2 rounded-xl border border-blue-400/25 bg-[#0C1326]/80 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-colors duration-200 hover:border-sky-400/50 hover:bg-blue-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <GitHubIcon className="h-4 w-4 text-sky-300" />
              <span>{t.secondaryCta}</span>
              <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300" />
            </motion.a>
          </div>

          {/* Discreet Circular Social Icons + Copy Email */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <motion.a
              href={CONTACTS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-500/20 bg-[#0C1326]/80 text-slate-300 transition-all duration-200 hover:border-sky-400/50 hover:bg-blue-500/15 hover:text-sky-300 hover:shadow-[0_0_18px_rgba(56,189,248,0.3)]"
            >
              <GitHubIcon className="h-[18px] w-[18px]" />
            </motion.a>

            <motion.a
              href={CONTACTS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-500/20 bg-[#0C1326]/80 text-slate-300 transition-all duration-200 hover:border-sky-400/50 hover:bg-blue-500/15 hover:text-sky-300 hover:shadow-[0_0_18px_rgba(56,189,248,0.3)]"
            >
              <LinkedInIcon className="h-[18px] w-[18px]" />
            </motion.a>

            <motion.a
              href={`mailto:${CONTACTS.email}`}
              aria-label={`Enviar e-mail para ${CONTACTS.email}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-500/20 bg-[#0C1326]/80 text-slate-300 transition-all duration-200 hover:border-sky-400/50 hover:bg-blue-500/15 hover:text-sky-300 hover:shadow-[0_0_18px_rgba(56,189,248,0.3)]"
            >
              <Mail className="h-[18px] w-[18px]" />
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopyEmail}
              whileTap={{ scale: 0.96 }}
              className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-3.5 font-mono text-xs transition-all duration-200 ${
                copied
                  ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.28)]'
                  : 'border-blue-500/20 bg-[#0C1326]/80 text-slate-300 hover:border-sky-400/45 hover:text-sky-200'
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>{t.copiedLabel}</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Copy className="h-3.5 w-3.5 text-sky-400" />
                    <span className="hidden sm:inline">{CONTACTS.email}</span>
                    <span className="sm:hidden">{t.copyEmailLabel}</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.div>

        {/* Right Column — Circular Luminous Avatar Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center lg:justify-end"
        >
          <div className="relative flex items-center justify-center">
            {/* Outer Animated Ambient Blue Halo */}
            <div
              aria-hidden="true"
              className="animate-avatar-glow pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-blue-600/35 via-sky-400/25 to-indigo-600/35 blur-2xl"
            />

            {/* Subtle Orbital Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-full border border-sky-400/20"
            />

            {/* Luminous Circular Ring Container */}
            <div className="relative h-56 w-56 rounded-full bg-gradient-to-tr from-blue-600 via-sky-400 to-indigo-500 p-[3px] shadow-[0_0_45px_rgba(59,130,246,0.4)] sm:h-64 sm:w-64 lg:h-72 lg:w-72">
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#070D1F]">
                {!avatarFailed ? (
                  <img
                    src={CONTACTS.avatarPath}
                    alt={CONTACTS.fullName}
                    onError={() => setAvatarFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(56,189,248,0.22),rgba(7,13,31,0.96)_72%)] p-6 text-center">
                    <span className="bg-gradient-to-br from-white via-sky-200 to-blue-400 bg-clip-text font-mono text-5xl font-bold tracking-tighter text-transparent sm:text-6xl">
                      AL
                    </span>
                    <span className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-sky-300/80">
                      ICMC · USP
                    </span>
                    <span className="mt-3 rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
                      /avatar.jpg
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
