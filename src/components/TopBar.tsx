import { motion } from 'framer-motion';
import type { Language } from '../data/i18n';

interface TopBarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  hideOnDesktop?: boolean;
}

export function TopBar({
  lang,
  onChangeLang,
  hideOnDesktop = false,
}: TopBarProps) {
  return (
    <header
      className={`sticky top-0 z-40 w-full transition-opacity duration-300 ${
        hideOnDesktop ? 'lg:pointer-events-none lg:opacity-0' : 'opacity-100'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-end px-5 sm:px-8 lg:px-10">
        {/* PT | EN Language Switcher Pill */}
        <div
          role="group"
          aria-label="Selecionar idioma / Select language"
          className="relative inline-flex items-center rounded-full border border-[#D6B98C]/20 bg-[#16161A]/85 p-1 backdrop-blur-xl shadow-[0_8px_28px_rgba(0,0,0,0.55)]"
        >
          {(['pt', 'en'] as const).map((option) => {
            const active = lang === option;
            return (
              <motion.button
                key={option}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onChangeLang(option)}
                aria-pressed={active}
                className={`relative z-10 cursor-pointer rounded-full px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${
                  active
                    ? 'text-[#0B0B0D]'
                    : 'text-[#A1A1AA] hover:text-[#F7F5F0]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="topbar-lang-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#C9A461] via-[#D6B98C] to-[#F2DFB6] shadow-[0_0_16px_rgba(214,185,140,0.45)]"
                  />
                )}
                {option}
              </motion.button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
