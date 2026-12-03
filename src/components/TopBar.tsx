import { motion } from 'framer-motion';
import { CONTACTS, type Language } from '../data/i18n';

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
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand */}
        <motion.a
          href="#home"
          whileTap={{ scale: 0.96 }}
          className="group inline-flex items-center gap-2.5 rounded-full border border-[#D6B98C]/[0.18] bg-[#16161A]/80 px-3.5 py-1.5 font-mono text-xs font-medium tracking-tight text-[#F7F5F0] backdrop-blur-xl transition-colors hover:border-[#D6B98C]/45 hover:text-[#F2DFB6]"
        >
          <span
            className="h-2 w-2 rounded-full bg-gradient-to-tr from-[#C9A461] to-[#F2DFB6] shadow-[0_0_10px_rgba(214,185,140,0.8)] transition-transform duration-200 group-hover:scale-125"
            aria-hidden="true"
          />
          <span>{CONTACTS.brand}</span>
        </motion.a>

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
