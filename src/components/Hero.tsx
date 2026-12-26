import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Database,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  Network,
} from 'lucide-react';
import {
  CONTACTS,
  TRANSLATIONS,
  type HeroStatItem,
  type Language,
} from '../data/i18n';
import { useTypewriter } from '../hooks/useTypewriter';
import { GitHubIcon, LinkedInIcon } from './Icons';

interface HeroProps {
  lang: Language;
}

function StatIcon({ icon }: { icon: HeroStatItem['icon'] }) {
  switch (icon) {
    case 'graduation':
      return <GraduationCap className="h-4 w-4 text-[#D6B98C]" />;
    case 'code':
      return <Code2 className="h-4 w-4 text-[#D6B98C]" />;
    case 'layers':
      return <Layers className="h-4 w-4 text-[#D6B98C]" />;
    case 'network':
      return <Network className="h-4 w-4 text-[#D6B98C]" />;
    case 'database':
      return <Database className="h-4 w-4 text-[#D6B98C]" />;
  }
}

export function Hero({ lang }: HeroProps) {
  const t = TRANSLATIONS[lang].hero;
  const resumeHref = CONTACTS.resumePdfs[lang];
  const typedText = useTypewriter({
    phrases: t.roles,
    resetKey: lang,
    typeSpeedMs: 55,
    deleteSpeedMs: 30,
    pauseMs: 1750,
  });

  const [avatarFailed, setAvatarFailed] = useState(false);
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
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Main 2-column Hero Row */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.25fr_auto] lg:gap-16">
          {/* Left Column — Expanded Typography */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D6B98C]/25 bg-[#16161A]/85 px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D6B98C] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E8D3B0]" />
              </span>
              <span className="font-mono text-xs text-[#E8D3B0]">
                {t.availability}
              </span>
            </div>

            {/* Warm Sand Greeting */}
            <p className="mt-7 font-mono text-sm font-medium tracking-wide text-[#D6B98C] sm:text-base">
              {t.greeting}
            </p>

            {/* Enlarged Main Name */}
            <h1 className="mt-2.5 text-5xl font-bold leading-[1.04] tracking-tight text-[#F7F5F0] md:text-7xl">
              {CONTACTS.fullName}
            </h1>

            {/* Enlarged Rotating Typewriter Subtitle */}
            <div
              aria-live="polite"
              className="mt-4 flex min-h-[3.25rem] items-center py-1 font-mono text-2xl font-medium leading-[1.3] sm:min-h-[3.75rem] md:text-3xl"
            >
              <span className="mr-2.5 text-[#C9A461]" aria-hidden="true">
                &gt;
              </span>
              <span className="inline-block bg-gradient-to-r from-[#C9A461] via-[#E8D3B0] to-[#F2DFB6] bg-clip-text py-1.5 leading-[1.3] text-transparent">
                {typedText}
              </span>
              <span
                aria-hidden="true"
                className="animate-cursor-blink ml-1.5 inline-block h-7 w-[3px] shrink-0 rounded-full bg-[#D6B98C] md:h-8"
              />
            </div>

            {/* Enlarged Concise Summary */}
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#A1A1AA] md:text-xl">
              {t.description}
            </p>

            {/* CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <motion.a
                href="#projetos"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#C9A461] via-[#D6B98C] to-[#F2DFB6] px-6 py-3.5 text-sm font-bold text-[#0B0B0D] shadow-[0_0_28px_rgba(201,164,97,0.38)] transition-shadow duration-200 hover:shadow-[0_0_38px_rgba(242,223,182,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B98C]"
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
                className="group inline-flex items-center gap-2 rounded-xl border border-[#D6B98C]/25 bg-[#16161A]/90 px-5 py-3.5 text-sm font-semibold text-[#F7F5F0] backdrop-blur-md transition-colors duration-200 hover:border-[#D6B98C]/60 hover:text-[#F2DFB6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B98C]"
              >
                <GitHubIcon className="h-4 w-4 text-[#D6B98C]" />
                <span>{t.secondaryCta}</span>
                <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F2DFB6]" />
              </motion.a>

              <motion.a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-[#16161A]/70 px-5 py-3.5 text-sm font-medium text-[#E8D3B0] transition-colors duration-200 hover:border-[#D6B98C]/45 hover:bg-[#16161A]"
              >
                <FileText className="h-4 w-4 text-[#D6B98C]" />
                <span>{t.resumeCta}</span>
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
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D6B98C]/[0.2] bg-[#16161A]/85 text-[#A1A1AA] transition-all duration-200 hover:border-[#D6B98C]/55 hover:text-[#F2DFB6] hover:shadow-[0_0_18px_rgba(214,185,140,0.22)]"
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
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D6B98C]/[0.2] bg-[#16161A]/85 text-[#A1A1AA] transition-all duration-200 hover:border-[#D6B98C]/55 hover:text-[#F2DFB6] hover:shadow-[0_0_18px_rgba(214,185,140,0.22)]"
              >
                <LinkedInIcon className="h-[18px] w-[18px]" />
              </motion.a>

              <motion.a
                href={`mailto:${CONTACTS.email}`}
                aria-label={`Enviar e-mail para ${CONTACTS.email}`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D6B98C]/[0.2] bg-[#16161A]/85 text-[#A1A1AA] transition-all duration-200 hover:border-[#D6B98C]/55 hover:text-[#F2DFB6] hover:shadow-[0_0_18px_rgba(214,185,140,0.22)]"
              >
                <Mail className="h-[18px] w-[18px]" />
              </motion.a>

              <motion.button
                type="button"
                onClick={handleCopyEmail}
                whileTap={{ scale: 0.96 }}
                className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 font-mono text-xs transition-all duration-200 ${
                  copied
                    ? 'border-[#D6B98C]/60 bg-[#D6B98C]/15 text-[#F2DFB6] shadow-[0_0_18px_rgba(214,185,140,0.28)]'
                    : 'border-[#D6B98C]/[0.2] bg-[#16161A]/85 text-[#A1A1AA] hover:border-[#D6B98C]/50 hover:text-[#F7F5F0]'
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
                      <Check className="h-3.5 w-3.5 text-[#F2DFB6]" />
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
                      <Copy className="h-3.5 w-3.5 text-[#D6B98C]" />
                      <span className="hidden sm:inline">{CONTACTS.email}</span>
                      <span className="sm:hidden">{t.copyEmailLabel}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column — Enlarged Circular Luminous Sand/Gold Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center lg:justify-end"
          >
            <div className="relative flex items-center justify-center">
              {/* Soft Ambient Sand/Gold Halo Glow */}
              <div
                aria-hidden="true"
                className="animate-avatar-glow pointer-events-none absolute -inset-7 rounded-full bg-gradient-to-tr from-[#C9A461]/30 via-[#E8D3B0]/20 to-[#D6B98C]/25 blur-3xl"
              />

              {/* Subtle Orbital Hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3.5 rounded-full border border-[#D6B98C]/20"
              />

              {/* Circular Frame: w-72 h-72 md:w-96 md:h-96 */}
              <div className="relative h-72 w-72 rounded-full bg-gradient-to-tr from-[#C9A461] via-[#F2DFB6] to-[#D6B98C] p-[3px] shadow-[0_0_55px_rgba(201,164,97,0.3)] md:h-96 md:w-96">
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#111114]">
                  {!avatarFailed ? (
                    <img
                      src={CONTACTS.avatarPath}
                      alt={CONTACTS.fullName}
                      onError={() => setAvatarFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(214,185,140,0.22),rgba(17,17,20,0.96)_72%)] p-6 text-center">
                      <span className="bg-gradient-to-br from-[#F7F5F0] via-[#E8D3B0] to-[#C9A461] bg-clip-text font-mono text-6xl font-bold tracking-tighter text-transparent md:text-7xl">
                        AL
                      </span>
                      <span className="mt-2 font-mono text-xs uppercase tracking-[0.22em] text-[#D6B98C]">
                        ICMC · USP
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-Card Credentials & Impact Strip (above the fold) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {t.stats.map((stat) => (
            <div
              key={stat.value}
              className="group relative overflow-hidden rounded-2xl border border-[#D6B98C]/[0.16] bg-[#16161A]/85 px-5 py-4 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D6B98C]/[0.45] hover:shadow-[0_12px_30px_rgba(0,0,0,0.55),0_0_24px_rgba(214,185,140,0.08)]"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-lg font-bold tracking-tight text-[#F7F5F0] transition-colors group-hover:text-[#F2DFB6] sm:text-xl">
                  {stat.value}
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D6B98C]/20 bg-[#0B0B0D]/80">
                  <StatIcon icon={stat.icon} />
                </span>
              </div>
              <p className="mt-1.5 font-mono text-xs text-[#A1A1AA]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
