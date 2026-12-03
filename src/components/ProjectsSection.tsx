import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, Terminal, X } from 'lucide-react';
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
      return 'text-slate-100';
    case 'accent':
      return 'text-sky-300';
    case 'success':
      return 'text-emerald-300';
    case 'muted':
      return 'text-slate-500';
    default:
      return 'text-slate-300';
  }
}

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const t = TRANSLATIONS[lang].projects;
  const [selectedProject, setSelectedProject] =
    useState<FeaturedProjectItem | null>(null);

  // Keep modal translated if user switches PT/EN while modal is open
  const activeModalProject = selectedProject
    ? (t.featured.find((p) => p.id === selectedProject.id) ?? selectedProject)
    : null;

  useEffect(() => {
    if (!activeModalProject) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setSelectedProject(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModalProject]);

  return (
    <section id="projetos" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-sky-400">
              {t.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.title}
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs text-slate-400">
            {t.subtitle}
          </p>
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
              className="group flex flex-col overflow-hidden rounded-2xl border border-blue-500/15 bg-[#0C1326]/90 backdrop-blur-xl shadow-[0_14px_40px_rgba(2,6,23,0.65)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/35 hover:shadow-[0_20px_50px_rgba(3,7,18,0.85),0_0_30px_rgba(37,99,235,0.16)]"
            >
              {/* Top Mini Terminal Mockup */}
              <div className="border-b border-blue-500/15 bg-[#060B18]">
                <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/90" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Terminal className="h-3 w-3 text-sky-400/80" />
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
                        <span className="mr-2 select-none text-sky-400">
                          {line.prompt}
                        </span>
                      )}
                      <span>{line.text}</span>
                    </p>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.05] bg-blue-950/20 px-4 py-1.5 font-mono text-[10px] text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-sky-400"
                    />
                    {project.terminalStatus}
                  </span>
                  <span className="text-sky-400/75">READY</span>
                </div>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-sky-400">
                    {project.category}
                  </span>
                  <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-white transition-colors group-hover:text-sky-200 sm:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  {/* Tech Glow Badges */}
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <TechBadge key={tech} label={tech} size="xs" />
                    ))}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-5 flex items-center justify-between border-t border-blue-500/15 pt-4">
                    <motion.a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileTap={{ scale: 0.96 }}
                      className="group/link inline-flex items-center gap-2 text-xs font-semibold text-slate-200 transition-colors hover:text-sky-300"
                    >
                      <GitHubIcon className="h-4 w-4 text-slate-400 transition-colors group-hover/link:text-sky-300" />
                      <span>{t.viewGithub}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-sky-300" />
                    </motion.a>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedProject(project)}
                      className="group/btn inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 font-mono text-xs font-medium text-sky-300 transition-all hover:border-sky-400/45 hover:bg-blue-500/20 hover:text-white"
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

        {/* Compact Additional Projects List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14"
        >
          <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-sky-400">
              {t.otherTitle}
            </h3>
            <span className="font-mono text-xs text-slate-400">
              {t.otherSubtitle}
            </span>
          </div>

          <ul className="divide-y divide-blue-500/15 overflow-hidden rounded-2xl border border-blue-500/15 bg-[#0C1326]/75 backdrop-blur-xl">
            {t.others.map((item) => (
              <li key={item.title}>
                <div className="group flex flex-col gap-3 px-5 py-4 transition-colors duration-200 hover:bg-blue-500/[0.06] md:flex-row md:items-center md:justify-between">
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 flex-1"
                  >
                    <p className="text-sm font-semibold text-white transition-colors group-hover:text-sky-300">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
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
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-500/15 bg-white/[0.03] text-slate-400 transition-all group-hover:border-sky-400/40 group-hover:text-sky-300"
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

      {/* Project Details Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/80 p-4 backdrop-blur-md"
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
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-blue-400/30 bg-[#0B1224] shadow-[0_24px_70px_rgba(2,6,23,0.95),0_0_40px_rgba(59,130,246,0.2)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-blue-500/15 px-6 py-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
                    {activeModalProject.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 text-xl font-bold tracking-tight text-white"
                  >
                    {activeModalProject.title}
                  </h3>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setSelectedProject(null)}
                  aria-label={t.closeModal}
                  className="cursor-pointer rounded-lg border border-blue-500/20 bg-white/[0.04] p-2 text-slate-300 transition-colors hover:border-sky-400/40 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>

              <div className="max-h-[70vh] overflow-y-auto px-6 py-5">
                <p className="text-sm leading-relaxed text-slate-300">
                  {activeModalProject.description}
                </p>

                <div className="mt-5 rounded-xl border border-blue-500/15 bg-[#060B18] p-4 font-mono text-xs">
                  {activeModalProject.terminalLines.map((line, i) => (
                    <p
                      key={i}
                      className={`leading-relaxed ${getLineColor(line.tone)}`}
                    >
                      {line.prompt && (
                        <span className="mr-2 text-sky-400">{line.prompt}</span>
                      )}
                      {line.text}
                    </p>
                  ))}
                </div>

                <h4 className="mt-6 font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                  {t.architectureTitle}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeModalProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="mt-6 font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                  {t.stackTitle}
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeModalProject.stack.map((tech) => (
                    <TechBadge key={tech} label={tech} />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-blue-500/15 bg-[#070D1E]/70 px-6 py-4">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedProject(null)}
                  className="cursor-pointer rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {t.closeModal}
                </motion.button>
                <motion.a
                  href={activeModalProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-sky-500 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_18px_rgba(59,130,246,0.45)]"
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
    </section>
  );
}
