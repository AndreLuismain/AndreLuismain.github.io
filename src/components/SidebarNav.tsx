import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronsLeft, ChevronsRight, FileText, Mail } from 'lucide-react';
import {
  CONTACTS,
  TRANSLATIONS,
  type Language,
  type SectionId,
} from '../data/i18n';
import { NAV_DOCK_ITEMS } from './FloatingDock';
import { GitHubIcon, LinkedInIcon } from './Icons';

interface SidebarNavProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onOpenResume: () => void;
}

export function SidebarNav({
  lang,
  onChangeLang,
  activeSection,
  onSelectSection,
  collapsed,
  onToggleCollapse,
  onOpenResume,
}: SidebarNavProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const labels = TRANSLATIONS[lang].nav;
  const st = TRANSLATIONS[lang].sidebar;

  return (
    <motion.aside
      aria-label="Barra lateral de navegação"
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1, width: collapsed ? 76 : 256 }}
      exit={{ x: -80, opacity: 0 }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 bottom-0 left-0 z-50 hidden flex-col justify-between border-r border-[#D6B98C]/[0.16] bg-[#111114]/92 backdrop-blur-xl shadow-[8px_0_40px_rgba(0,0,0,0.65)] lg:flex"
    >
      {/* Top: Mini Avatar + Name + Subtitle */}
      <div className="flex flex-col gap-6 px-3.5 pt-6">
        <a
          href="#home"
          onClick={() => onSelectSection('home')}
          className={`flex items-center gap-3 rounded-xl p-1.5 transition-colors hover:bg-[#16161A] ${
            collapsed ? 'justify-center' : ''
          }`}
          title={CONTACTS.fullName}
        >
          <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-tr from-[#C9A461] via-[#F2DFB6] to-[#D6B98C] p-[1.5px] shadow-[0_0_16px_rgba(214,185,140,0.3)]">
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#0B0B0D]">
              {!avatarFailed ? (
                <img
                  src={CONTACTS.avatarPath}
                  alt={CONTACTS.shortName}
                  onError={() => setAvatarFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="font-mono text-xs font-bold text-[#E8D3B0]">
                  AL
                </span>
              )}
            </div>
          </div>

          {!collapsed && (
            <div className="min-w-0 overflow-hidden">
              <p className="truncate text-sm font-bold tracking-tight text-[#F7F5F0]">
                {CONTACTS.shortName}
              </p>
              <p className="truncate font-mono text-[11px] text-[#D6B98C]">
                {st.subtitle}
              </p>
            </div>
          )}
        </a>

        {/* Middle: Vertical Navigation Links */}
        <nav aria-label="Seções do portfólio" className="flex flex-col gap-1">
          {NAV_DOCK_ITEMS.map(({ id, icon: Icon }) => {
            const isActive = activeSection === id;
            return (
              <motion.a
                key={id}
                href={`#${id}`}
                onClick={() => onSelectSection(id)}
                whileTap={{ scale: 0.96 }}
                title={collapsed ? labels[id] : undefined}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  collapsed ? 'justify-center px-0' : ''
                } ${
                  isActive
                    ? 'text-[#F2DFB6]'
                    : 'text-[#A1A1AA] hover:bg-[#16161A]/80 hover:text-[#F7F5F0]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-[#D6B98C]/35 bg-[#D6B98C]/[0.13] shadow-[0_0_20px_rgba(214,185,140,0.14)]"
                  />
                )}
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 ${
                    isActive ? 'text-[#D6B98C]' : 'text-[#A1A1AA]'
                  }`}
                />
                {!collapsed && (
                  <span className="truncate whitespace-nowrap">
                    {labels[id]}
                  </span>
                )}
              </motion.a>
            );
          })}
        </nav>
      </div>

      {/* Bottom: SOCIALS + PT|EN + Resume + Collapse */}
      <div className="flex flex-col gap-3.5 border-t border-[#D6B98C]/[0.12] px-3.5 pt-4 pb-5">
        {/* SOCIALS */}
        <div>
          {!collapsed && (
            <p className="mb-2 px-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A1A1AA]/70">
              {st.socialsLabel}
            </p>
          )}
          <div
            className={`flex items-center gap-2 ${
              collapsed ? 'flex-col' : 'justify-start'
            }`}
          >
            <motion.a
              href={CONTACTS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              whileTap={{ scale: 0.94 }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6B98C]/[0.16] bg-[#16161A] text-[#A1A1AA] transition-colors hover:border-[#D6B98C]/45 hover:text-[#F2DFB6]"
            >
              <GitHubIcon className="h-4 w-4" />
            </motion.a>

            <motion.a
              href={CONTACTS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              whileTap={{ scale: 0.94 }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6B98C]/[0.16] bg-[#16161A] text-[#A1A1AA] transition-colors hover:border-[#D6B98C]/45 hover:text-[#F2DFB6]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </motion.a>

            <motion.a
              href={`mailto:${CONTACTS.email}`}
              aria-label="E-mail"
              title={CONTACTS.email}
              whileTap={{ scale: 0.94 }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6B98C]/[0.16] bg-[#16161A] text-[#A1A1AA] transition-colors hover:border-[#D6B98C]/45 hover:text-[#F2DFB6]"
            >
              <Mail className="h-4 w-4" />
            </motion.a>
          </div>
        </div>

        {/* Language Two-Tab Switcher */}
        {collapsed ? (
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => onChangeLang(lang === 'pt' ? 'en' : 'pt')}
            title="PT | EN"
            className="mx-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#D6B98C]/25 bg-[#16161A] font-mono text-[11px] font-bold uppercase text-[#E8D3B0] transition-colors hover:border-[#D6B98C]/55"
          >
            {lang}
          </motion.button>
        ) : (
          <div
            role="group"
            aria-label="Selecionar idioma / Select language"
            className="grid grid-cols-2 rounded-xl border border-[#D6B98C]/[0.18] bg-[#16161A] p-1"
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
                  className={`relative z-10 cursor-pointer rounded-lg py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                    active
                      ? 'text-[#0B0B0D]'
                      : 'text-[#A1A1AA] hover:text-[#F7F5F0]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="sidebar-lang-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-[#C9A461] via-[#D6B98C] to-[#F2DFB6]"
                    />
                  )}
                  {option}
                </motion.button>
              );
            })}
          </div>
        )}

        {/* View Resume CTA */}
        <motion.button
          type="button"
          onClick={onOpenResume}
          whileTap={{ scale: 0.96 }}
          title={collapsed ? st.viewResume : undefined}
          className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D6B98C]/35 bg-gradient-to-r from-[#C9A461]/20 via-[#D6B98C]/15 to-[#F2DFB6]/20 py-2.5 text-xs font-semibold text-[#F2DFB6] transition-all hover:border-[#D6B98C]/65 hover:from-[#C9A461]/30 hover:to-[#F2DFB6]/30 ${
            collapsed ? 'px-0' : 'px-3.5'
          }`}
        >
          <FileText className="h-4 w-4 shrink-0 text-[#D6B98C]" />
          {!collapsed && <span className="whitespace-nowrap">{st.viewResume}</span>}
        </motion.button>

        {/* Collapse / Expand Button */}
        <motion.button
          type="button"
          onClick={onToggleCollapse}
          whileTap={{ scale: 0.96 }}
          aria-label={collapsed ? st.expand : st.collapse}
          title={collapsed ? st.expand : st.collapse}
          className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/[0.07] bg-[#16161A]/70 py-2 font-mono text-[11px] text-[#A1A1AA] transition-colors hover:border-[#D6B98C]/35 hover:text-[#E8D3B0] ${
            collapsed ? 'px-0' : 'px-3'
          }`}
        >
          {collapsed ? (
            <ChevronsRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronsLeft className="h-4 w-4" />
              <span>{st.collapse}</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.aside>
  );
}
