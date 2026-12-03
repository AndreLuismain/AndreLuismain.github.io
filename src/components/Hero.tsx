import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO } from '../data/portfolio';
import { GitHubIcon } from './Icons';

export function Hero() {
  return (
    <section
      id="topo"
      className="mx-auto max-w-5xl px-6 pb-20 pt-20 sm:pb-24 sm:pt-28"
    >
      <div className="max-w-3xl">
        {/* Availability Badge */}
        <div className="animate-hero-in inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#14171C] px-3.5 py-1.5">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-xs text-zinc-300">
            {HERO.availability}
          </span>
        </div>

        {/* Heading & Subtitle */}
        <h1 className="animate-hero-in-delay-1 mt-7 text-4xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-5xl sm:leading-[1.1]">
          {HERO.title}
        </h1>

        <p className="animate-hero-in-delay-2 mt-4 text-xl font-medium tracking-[-0.015em] text-zinc-300 sm:text-2xl">
          {HERO.subtitle}
        </p>

        {/* Short Description */}
        <p className="animate-hero-in-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-zinc-400">
          {HERO.description}
        </p>

        {/* CTAs */}
        <div className="animate-hero-in-delay-3 mt-9 flex flex-wrap items-center gap-3.5">
          <a
            href={HERO.primaryCta.href}
            className="group inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-all duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            <span>{HERO.primaryCta.label}</span>
            <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>

          <a
            href={HERO.secondaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#14171C] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-white/[0.2] hover:bg-[#191D24] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            <GitHubIcon className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-zinc-100" />
            <span>{HERO.secondaryCta.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
          </a>
        </div>
      </div>
    </section>
  );
}
