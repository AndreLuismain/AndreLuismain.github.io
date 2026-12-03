import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE } from '../data/portfolio';
import { GitHubIcon } from './Icons';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#292E42] bg-[#16161E]/90 backdrop-blur-md'
          : 'border-b border-[#292E42]/60 bg-[#16161E]/75 backdrop-blur-md'
      }`}
    >
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6"
      >
        <a
          href="#topo"
          className="group inline-flex items-center gap-2 font-mono text-sm font-medium tracking-tight text-[#C0CAF5] transition-colors hover:text-[#7AA2F7]"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#7AA2F7] transition-transform duration-200 group-hover:scale-125 group-hover:bg-[#7DCFFF]"
            aria-hidden="true"
          />
          <span>{SITE.brand}</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.href.replace('#', '');
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`text-sm transition-colors duration-150 ${
                      isActive
                        ? 'font-medium text-[#7AA2F7]'
                        : 'text-[#A9B1D6] hover:text-[#7AA2F7]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <span className="h-4 w-px bg-[#292E42]" aria-hidden="true" />

          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de André Luís"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#A9B1D6] transition-colors duration-150 hover:bg-[#24283B] hover:text-[#7AA2F7]"
          >
            <GitHubIcon className="h-[18px] w-[18px]" />
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de André Luís"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#A9B1D6] transition-colors hover:bg-[#24283B] hover:text-[#7AA2F7]"
          >
            <GitHubIcon className="h-[18px] w-[18px]" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#292E42] bg-[#24283B] text-[#C0CAF5] transition-colors hover:border-[#414868] hover:text-[#7AA2F7]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#292E42] bg-[#16161E]/95 px-6 py-4 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-2 py-2.5 text-sm text-[#A9B1D6] transition-colors hover:bg-[#24283B] hover:text-[#7AA2F7]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
