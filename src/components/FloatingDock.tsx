import { motion } from 'framer-motion';
import {
  Briefcase,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  User,
} from 'lucide-react';
import { TRANSLATIONS, type Language, type SectionId } from '../data/i18n';

interface FloatingDockProps {
  lang: Language;
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
}

const DOCK_ITEMS: Array<{
  id: SectionId;
  icon: typeof Home;
}> = [
  { id: 'home', icon: Home },
  { id: 'sobre', icon: User },
  { id: 'projetos', icon: FolderGit2 },
  { id: 'experiencia', icon: Briefcase },
  { id: 'formacao', icon: GraduationCap },
  { id: 'contato', icon: Mail },
];

export function FloatingDock({
  lang,
  activeSection,
  onSelectSection,
}: FloatingDockProps) {
  const labels = TRANSLATIONS[lang].nav;

  return (
    <nav
      aria-label="Navegação flutuante"
      className="fixed bottom-4 left-1/2 z-50 w-max max-w-[calc(100vw-1.25rem)] -translate-x-1/2 sm:bottom-6"
    >
      <div className="flex items-center gap-0.5 rounded-full border border-blue-500/20 bg-[#0B1224]/80 p-1.5 backdrop-blur-xl shadow-[0_14px_44px_rgba(2,6,23,0.85),0_0_24px_rgba(37,99,235,0.16)] sm:gap-1">
        {DOCK_ITEMS.map(({ id, icon: Icon }) => {
          const isActive = activeSection === id;
          return (
            <motion.a
              key={id}
              href={`#${id}`}
              onClick={() => onSelectSection(id)}
              whileTap={{ scale: 0.96 }}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors duration-200 sm:px-3.5 sm:py-2 sm:text-[13px] ${
                isActive
                  ? 'text-white'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="dock-active-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 shadow-[0_0_20px_rgba(59,130,246,0.55)]"
                />
              )}

              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive ? 'text-white' : 'text-slate-400'
                }`}
              />
              <span
                className={
                  isActive
                    ? 'inline whitespace-nowrap'
                    : 'hidden whitespace-nowrap md:inline'
                }
              >
                {labels[id]}
              </span>
            </motion.a>
          );
        })}
      </div>
    </nav>
  );
}
