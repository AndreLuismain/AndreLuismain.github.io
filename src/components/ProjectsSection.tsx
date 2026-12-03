import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  LayoutGrid,
  Terminal,
  X,
} from 'lucide-react';
import {
  TRANSLATIONS,
  type FeaturedProjectItem,
  type Language,
  type TerminalLine,
} from '../data/i18n';
import { GitHubIcon } from './Icons';
import { TechBadge } from './TechBadge';

interface ProjectsSectionProps {
  lang: Language;
}

function getLineColor(tone?: TerminalLine['tone']) {
  switch (tone) {
    case 'cmd':
      return 'text-[#F7F5F0]';
    case 'accent':
      return 'text-[#E8D3B0]';
    case 'success':
      return 'text-emerald-300';
    case 'muted':
      return 'text-[#A1A1AA]/70';
    default:
      return 'text-[#A1A1AA]';
  }
}

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const t = TRANSLATIONS[lang].projects;
  const [selectedProject, setSelectedProject] =
    useState<FeaturedProjectItem | null>(null);
  const [moreModalOpen, setMoreModalOpen] = useState(false);

  const activeModalProject = selectedProject
    ? (t.featured.find((p) => p.id === selectedProject.id) ?? selectedProject)
    : null;

  useEffect(() => {
    if (!activeModalProject && !moreModalOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setMoreModalOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModalProject, moreModalOpen]);

  return (
    <section id="projetos" className="scroll-mt-16 py-20 sm:py-28">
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
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#F7F5F0] sm:text-4xl">
            {t.title}
          </h2>
        </motion.div>

        {/* Featured 2x2 Visual Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {t.featured.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.5,
                delay: index * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#D6B98C]/[0.16] bg-[#16161A]/95 backdrop-blur-xl shadow-[0_14px_40px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D6B98C]/[0.45] hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_28px_rgba(214,185,140,0.1)]"
            >
              {/* Top Mini Terminal Mockup */}
              <div className="border-b border-[#D6B98C]/[0.14] bg-[#0B0B0D]">
                <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/90" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1AA]">
                    <Terminal className="h-3 w-3 text-[#D6B98C]" />
                    <span>{project.terminalTitle}</span>
                  </div>
                  <span className="w-8" aria-hidden="true" />
                </div>

                <div className="space-y-1.5 px-4 py-3.5 font-mono text-[11.5px] leading-relaxed">
                  {project.terminalLines.map((line, i) => (
                    <p
                      key={i}
                      className={`truncate ${getLineColor(line.tone)}`}
                      title={line.text}
                    >
                      {line.prompt && (
                        <span className="mr-2 select-none text-[#C9A461]">
                          {line.prompt}
                        </span>
                      )}
                      <span>{line.text}</span>
                    </p>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.05] bg-[#111114]/80 px-4 py-1.5 font-mono text-[10px] text-[#A1A1AA]">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#D6B98C]"
                    />
                    {project.terminalStatus}
                  </span>
                  <span className="text-[#D6B98C]/80">READY</span>
                </div>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#D6B98C]">
                    {project.category}
                  </span>
                  <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-[#F7F5F0] transition-colors group-hover:text-[#F2DFB6] sm:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  {/* Tech Glow Badges (official brand colors on hover) */}
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <TechBadge key={tech} label={tech} size="xs" />
                    ))}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-5 flex items-center justify-between border-t border-[#D6B98C]/[0.14] pt-4">
                    <motion.a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileTap={{ scale: 0.96 }}
                      className="group/link inline-flex items-center gap-2 text-xs font-semibold text-[#F7F5F0] transition-colors hover:text-[#E8D3B0]"
                    >
                      <GitHubIcon className="h-4 w-4 text-[#A1A1AA] transition-colors group-hover/link:text-[#D6B98C]" />
                      <span>{t.viewGithub}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA] transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-[#E8D3B0]" />
                    </motion.a>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedProject(project)}
                      className="group/btn inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D6B98C]/25 bg-[#D6B98C]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#E8D3B0] transition-all hover:border-[#D6B98C]/55 hover:bg-[#D6B98C]/20 hover:text-[#F2DFB6]"
                    >
                      <span>{t.details}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Compact Additional Projects List + "Ver mais" Modal Trigger */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14"
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#D6B98C]">
              {t.otherTitle}
            </h3>

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setMoreModalOpen(true)}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D6B98C]/30 bg-[#16161A]/90 px-3.5 py-1.5 font-mono text-xs font-medium text-[#E8D3B0] transition-all duration-200 hover:border-[#D6B98C]/65 hover:bg-[#D6B98C]/15 hover:text-[#F2DFB6] hover:shadow-[0_0_18px_rgba(214,185,140,0.2)]"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-[#C9A461] transition-transform duration-200 group-hover:scale-110" />
              <span>{t.viewMore}</span>
            </motion.button>
          </div>

          <ul className="divide-y divide-[#D6B98C]/[0.12] overflow-hidden rounded-2xl border border-[#D6B98C]/[0.16] bg-[#16161A]/85 backdrop-blur-xl">
            {t.others.map((item) => (
              <li key={item.title}>
                <div className="group flex flex-col gap-3 px-5 py-4 transition-colors duration-200 hover:bg-[#D6B98C]/[0.05] md:flex-row md:items-center md:justify-between">
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 flex-1"
                  >
                    <p className="text-sm font-semibold text-[#F7F5F0] transition-colors group-hover:text-[#F2DFB6]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                      {item.description}
                    </p>
                  </a>

                  <div className="flex flex-wrap items-center justify-between gap-2 md:justify-end">
                    <div className="flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <TechBadge key={tech} label={tech} size="xs" />
                      ))}
                    </div>
                    <motion.a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileTap={{ scale: 0.96 }}
                      aria-label={item.title}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D6B98C]/20 bg-[#0B0B0D]/70 text-[#A1A1AA] transition-all group-hover:border-[#D6B98C]/55 group-hover:text-[#F2DFB6]"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </motion.a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Featured Project Details Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#D6B98C]/35 bg-[#111114] shadow-[0_24px_70px_rgba(0,0,0,0.9),0_0_38px_rgba(214,185,140,0.14)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#D6B98C]/[0.16] bg-[#16161A] px-6 py-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#D6B98C]">
                    {activeModalProject.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 text-xl font-bold tracking-tight text-[#F7F5F0]"
                  >
                    {activeModalProject.title}
                  </h3>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setSelectedProject(null)}
                  aria-label={t.closeModal}
                  className="cursor-pointer rounded-lg border border-[#D6B98C]/20 bg-[#111114] p-2 text-[#A1A1AA] transition-colors hover:border-[#D6B98C]/45 hover:text-[#F7F5F0]"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>

              <div className="max-h-[70vh] overflow-y-auto px-6 py-5">
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  {activeModalProject.description}
                </p>

                <div className="mt-5 rounded-xl border border-[#D6B98C]/[0.16] bg-[#0B0B0D] p-4 font-mono text-xs">
                  {activeModalProject.terminalLines.map((line, i) => (
                    <p
                      key={i}
                      className={`leading-relaxed ${getLineColor(line.tone)}`}
                    >
                      {line.prompt && (
                        <span className="mr-2 text-[#C9A461]">{line.prompt}</span>
                      )}
                      {line.text}
                    </p>
                  ))}
                </div>

                <h4 className="mt-6 font-mono text-xs font-semibold uppercase tracking-wider text-[#D6B98C]">
                  {t.architectureTitle}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeModalProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1AA]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B98C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="mt-6 font-mono text-xs font-semibold uppercase tracking-wider text-[#D6B98C]">
                  {t.stackTitle}
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeModalProject.stack.map((tech) => (
                    <TechBadge key={tech} label={tech} />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-[#D6B98C]/[0.14] bg-[#16161A] px-6 py-4">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedProject(null)}
                  className="cursor-pointer rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold text-[#A1A1AA] transition-colors hover:bg-white/[0.06] hover:text-[#F7F5F0]"
                >
                  {t.closeModal}
                </motion.button>
                <motion.a
                  href={activeModalProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#C9A461] via-[#D6B98C] to-[#F2DFB6] px-4 py-2 text-xs font-bold text-[#0B0B0D] shadow-[0_0_18px_rgba(214,185,140,0.35)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>{t.viewGithub}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Monorepo "Ver mais" Catalog Modal */}
      <AnimatePresence>
        {moreModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMoreModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="monorepo-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#D6B98C]/40 bg-[#111114]/95 backdrop-blur-xl shadow-[0_28px_80px_rgba(0,0,0,0.92),0_0_45px_rgba(214,185,140,0.16)]"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[#D6B98C]/[0.16] bg-[#16161A]/90 px-6 py-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D6B98C]">
                    {t.monoModalEyebrow}
                  </p>
                  <h3
                    id="monorepo-modal-title"
                    className="mt-1 text-xl font-bold tracking-tight text-[#F7F5F0]"
                  >
                    {t.monoModalTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                    {t.monoModalDescription}
                  </p>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setMoreModalOpen(false)}
                  aria-label={t.closeModal}
                  className="shrink-0 cursor-pointer rounded-lg border border-[#D6B98C]/25 bg-[#111114] p-2 text-[#A1A1AA] transition-colors hover:border-[#D6B98C]/55 hover:text-[#F7F5F0]"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>

              {/* Scrollable Catalog List */}
              <div className="flex-1 overflow-y-auto px-6 py-5">
                <ul className="space-y-3">
                  {t.monorepoProjects.map((proj) => (
                    <li
                      key={proj.code}
                      className="group rounded-xl border border-[#D6B98C]/[0.14] bg-[#16161A]/85 p-4 transition-all duration-200 hover:border-[#D6B98C]/45 hover:bg-[#16161A]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <a
                          href={proj.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-w-0 flex-1"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="rounded-md border border-[#D6B98C]/30 bg-[#D6B98C]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#E8D3B0]">
                              {proj.code}
                            </span>
                            <h4 className="text-sm font-bold tracking-tight text-[#F7F5F0] transition-colors group-hover:text-[#F2DFB6] sm:text-base">
                              {proj.title}
                            </h4>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                            {proj.description}
                          </p>
                        </a>

                        <motion.a
                          href={proj.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileTap={{ scale: 0.94 }}
                          aria-label={`${proj.code} · ${proj.title}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D6B98C]/20 bg-[#0B0B0D]/80 text-[#A1A1AA] transition-colors group-hover:border-[#D6B98C]/55 group-hover:text-[#F2DFB6]"
                        >
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </motion.a>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {proj.stack.map((tech) => (
                          <TechBadge key={tech} label={tech} size="xs" />
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Centered Modal Footer CTA */}
              <div className="flex items-center justify-center border-t border-[#D6B98C]/[0.16] bg-[#16161A]/95 px-6 py-4">
                <motion.a
                  href={t.monoRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#C9A461] via-[#D6B98C] to-[#F2DFB6] px-5 py-2.5 text-xs font-bold text-[#0B0B0D] shadow-[0_0_24px_rgba(214,185,140,0.35)] transition-shadow hover:shadow-[0_0_32px_rgba(242,223,182,0.5)] sm:text-sm"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>{t.monoModalFooterCta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
