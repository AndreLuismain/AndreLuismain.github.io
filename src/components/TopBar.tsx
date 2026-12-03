import { motion } from 'framer-motion';
import { CONTACTS, type Language } from '../data/i18n';

interface TopBarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function TopBar({ lang, onChangeLang }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <motion.a
          href="#home"
          whileTap={{ scale: 0.96 }}
          className="group inline-flex items-center gap-2.5 rounded-full border border-blue-500/15 bg-[#0B1224]/75 px-3.5 py-1.5 font-mono text-xs font-medium tracking-tight text-slate-200 backdrop-blur-xl transition-colors hover:border-blue-400/35 hover:text-white"
        >
          <span
            className="h-2 w-2 rounded-full bg-gradient-to-tr from-blue-500 to-sky-300 shadow-[0_0_10px_rgba(56,189,248,0.85)] transition-transform duration-200 group-hover:scale-125"
            aria-hidden="true"
          />
          <span>{CONTACTS.brand}</span>
        </motion.a>

        {/* PT | EN Language Switcher Pill */}
        <div
          role="group"
          aria-label="Selecionar idioma / Select language"
          className="relative inline-flex items-center rounded-full border border-blue-500/20 bg-[#0B1224]/80 p-1 backdrop-blur-xl shadow-[0_8px_28px_rgba(2,6,23,0.6)]"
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
                  active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="lang-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 shadow-[0_0_16px_rgba(59,130,246,0.55)]"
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
