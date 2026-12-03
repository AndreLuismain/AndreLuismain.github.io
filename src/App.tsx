import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FloatingDock } from './components/FloatingDock';
import { Hero } from './components/Hero';
import { MouseTrailCanvas } from './components/MouseTrailCanvas';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SidebarNav } from './components/SidebarNav';
import { TopBar } from './components/TopBar';
import { TwinklingStars } from './components/TwinklingStars';
import type { Language, SectionId } from './data/i18n';

const SECTION_IDS: SectionId[] = [
  'home',
  'sobre',
  'projetos',
  'experiencia',
  'formacao',
  'contato',
];

export function App() {
  const [lang, setLang] = useState<Language>('pt');
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [pastHero, setPastHero] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  useEffect(() => {
    function updateScrollState() {
      const scrollPos = window.scrollY;
      const viewportBottom = scrollPos + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      const heroEl = document.getElementById('home');
      const heroThreshold = heroEl
        ? Math.max(360, heroEl.offsetHeight * 0.58)
        : 480;
      setPastHero(scrollPos > heroThreshold);

      if (scrollPos < 120) {
        setActiveSection('home');
        return;
      }

      if (docHeight - viewportBottom < 80) {
        setActiveSection('contato');
        return;
      }

      const pivot = scrollPos + window.innerHeight * 0.35;
      let current: SectionId = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= pivot) {
          current = id;
        }
      }

      setActiveSection(current);
    }

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  const desktopPaddingClass = pastHero
    ? sidebarCollapsed
      ? 'lg:pl-[76px]'
      : 'lg:pl-64'
    : 'lg:pl-0';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0B0B0D] text-[#F7F5F0]">
        {/* Ambient Warm Sand & Gold Glows on Dark Graphite */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="absolute -top-44 left-1/2 h-[540px] w-[820px] -translate-x-1/2 rounded-full bg-[#D6B98C]/[0.075] blur-[150px]" />
          <div className="absolute top-[38%] -left-44 h-[440px] w-[440px] rounded-full bg-[#C9A461]/[0.06] blur-[140px]" />
          <div className="absolute top-[66%] -right-36 h-[460px] w-[460px] rounded-full bg-[#E8D3B0]/[0.055] blur-[145px]" />
        </div>

        {/* Twinkling Stars Layer */}
        <TwinklingStars />

        {/* Interactive 60fps Warm Sand/Gold Mouse Trail */}
        <MouseTrailCanvas />

        {/* Desktop Left Collapsible Sidebar (morphs in when scrolling past Hero) */}
        <AnimatePresence>
          {pastHero && (
            <SidebarNav
              lang={lang}
              onChangeLang={setLang}
              activeSection={activeSection}
              onSelectSection={setActiveSection}
              collapsed={sidebarCollapsed}
              onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
              onOpenResume={() => setResumeOpen(true)}
            />
          )}
        </AnimatePresence>

        {/* Main Content Area (smoothly shifts margin when Sidebar is active/collapsed) */}
        <div
          className={`relative z-10 transition-[padding] duration-300 ease-out ${desktopPaddingClass}`}
        >
          <TopBar
            lang={lang}
            onChangeLang={setLang}
            hideOnDesktop={pastHero}
          />
          <main>
            <Hero lang={lang} onOpenResume={() => setResumeOpen(true)} />
            <AboutSection lang={lang} />
            <ProjectsSection lang={lang} />
            <ExperienceSection lang={lang} />
            <EducationSection lang={lang} />
          </main>
          <ContactSection lang={lang} />
        </div>

        {/* Bottom Dock: always visible on Hero; on mobile stays visible after scroll too */}
        <AnimatePresence>
          {!pastHero ? (
            <FloatingDock
              key="dock-all"
              lang={lang}
              activeSection={activeSection}
              onSelectSection={setActiveSection}
            />
          ) : (
            <FloatingDock
              key="dock-mobile"
              lang={lang}
              activeSection={activeSection}
              onSelectSection={setActiveSection}
              mobileOnly
            />
          )}
        </AnimatePresence>

        {/* Printable Executive Resume Modal */}
        <ResumeModal
          open={resumeOpen}
          lang={lang}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
