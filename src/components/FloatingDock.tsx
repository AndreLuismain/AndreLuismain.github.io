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
  mobileOnly?: boolean;
}

export const NAV_DOCK_ITEMS: Array<{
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
  mobileOnly = false,
}: FloatingDockProps) {
  const labels = TRANSLATIONS[lang].nav;

  return (
    <motion.nav
      aria-label="Navegação flutuante"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed bottom-4 left-1/2 z-50 w-max max-w-[calc(100vw-1.25rem)] -translate-x-1/2 sm:bottom-6 ${
        mobileOnly ? 'lg:hidden' : ''
      }`}
    >
      <div className="flex items-center gap-0.5 rounded-full border border-[#D6B98C]/25 bg-[#16161A]/85 p-1.5 backdrop-blur-xl shadow-[0_14px_44px_rgba(0,0,0,0.75),0_0_24px_rgba(214,185,140,0.12)] sm:gap-1">
        {NAV_DOCK_ITEMS.map(({ id, icon: Icon }) => {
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
                  ? 'text-[#0B0B0D]'
                  : 'text-[#A1A1AA] hover:text-[#F7F5F0]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="dock-active-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#C9A461] via-[#D6B98C] to-[#F2DFB6] shadow-[0_0_20px_rgba(214,185,140,0.45)]"
                />
              )}

              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive ? 'text-[#0B0B0D]' : 'text-[#A1A1AA]'
                }`}
              />
              <span
                className={
                  isActive
                    ? 'inline whitespace-nowrap font-semibold'
                    : 'hidden whitespace-nowrap md:inline'
                }
              >
                {labels[id]}
              </span>
            </motion.a>
          );
        })}
      </div>
    </motion.nav>
  );
}
