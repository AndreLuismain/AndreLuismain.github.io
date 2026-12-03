import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FloatingDock } from './components/FloatingDock';
import { Hero } from './components/Hero';
import { MouseTrailCanvas } from './components/MouseTrailCanvas';
import { ProjectsSection } from './components/ProjectsSection';
import { TopBar } from './components/TopBar';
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

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  useEffect(() => {
    function updateActiveSection() {
      const scrollPos = window.scrollY;
      const viewportBottom = scrollPos + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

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

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050814] text-slate-100">
        {/* Ambient Deep-Space Blue/Indigo/Cyan Nebula Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="absolute -top-40 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-blue-600/[0.14] blur-[140px]" />
          <div className="absolute top-[36%] -left-40 h-[440px] w-[440px] rounded-full bg-indigo-600/[0.12] blur-[130px]" />
          <div className="absolute top-[64%] -right-32 h-[460px] w-[460px] rounded-full bg-sky-500/[0.1] blur-[135px]" />
        </div>

        {/* Interactive 60fps Luminous Blue Mouse Trail */}
        <MouseTrailCanvas />

        {/* Foreground Content */}
        <div className="relative z-10">
          <TopBar lang={lang} onChangeLang={setLang} />
          <main>
            <Hero lang={lang} />
            <AboutSection lang={lang} />
            <ProjectsSection lang={lang} />
            <ExperienceSection lang={lang} />
            <EducationSection lang={lang} />
          </main>
          <ContactSection lang={lang} />
        </div>

        {/* Floating Bottom Glassmorphism Dock */}
        <FloatingDock
          lang={lang}
          activeSection={activeSection}
          onSelectSection={setActiveSection}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
