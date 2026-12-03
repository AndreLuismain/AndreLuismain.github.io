import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CONTACT, HERO } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './Icons';

export function Hero() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = CONTACT.email;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="topo"
      className="mx-auto max-w-5xl px-6 pb-20 pt-20 sm:pb-24 sm:pt-28"
    >
      <div className="max-w-3xl">
        {/* Availability Badge — Tokyo Night Green (#9ECE6A) */}
        <div className="animate-hero-in inline-flex items-center gap-2.5 rounded-full border border-[#9ECE6A]/30 bg-[#9ECE6A]/10 px-3.5 py-1.5">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9ECE6A] opacity-65" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9ECE6A]" />
          </span>
          <span className="font-mono text-xs text-[#9ECE6A]">
            {HERO.availability}
          </span>
        </div>

        {/* Heading & Subtitle */}
        <h1 className="animate-hero-in-delay-1 mt-7 text-4xl font-semibold tracking-[-0.03em] text-[#C0CAF5] sm:text-5xl sm:leading-[1.1]">
          {HERO.title}
        </h1>

        <p className="animate-hero-in-delay-2 mt-4 text-xl font-medium tracking-[-0.015em] text-[#7AA2F7] sm:text-2xl">
          {HERO.subtitle}
        </p>

        {/* Short Description */}
        <p className="animate-hero-in-delay-2 mt-5 max-w-2xl text-base leading-relaxed text-[#A9B1D6]">
          {HERO.description}
        </p>

        {/* CTAs */}
        <div className="animate-hero-in-delay-3 mt-9 flex flex-wrap items-center gap-3.5">
          <a
            href={HERO.primaryCta.href}
            className="group inline-flex items-center gap-2 rounded-lg bg-[#7AA2F7] px-5 py-2.5 text-sm font-semibold text-[#16161E] transition-all duration-200 hover:bg-[#7DCFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA2F7]"
          >
            <span>{HERO.primaryCta.label}</span>
            <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>

          <a
            href={HERO.secondaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-lg border border-[#292E42] bg-[#24283B] px-5 py-2.5 text-sm font-medium text-[#C0CAF5] transition-all duration-200 hover:border-[#414868] hover:text-[#7AA2F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA2F7]"
          >
            <GitHubIcon className="h-4 w-4 text-[#A9B1D6] transition-colors group-hover:text-[#7AA2F7]" />
            <span>{HERO.secondaryCta.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#565F89] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7AA2F7]" />
          </a>
        </div>

        {/* Direct Contact Strip */}
        <div className="animate-hero-in-delay-3 mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 font-mono text-xs text-[#565F89]">
          <a
            href={CONTACT.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-[#A9B1D6] transition-colors hover:text-[#7AA2F7]"
          >
            <LinkedInIcon className="h-3.5 w-3.5 text-[#7AA2F7]" />
            <span>{CONTACT.linkedin.handle}</span>
            <ArrowUpRight className="h-3 w-3 text-[#565F89] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7AA2F7]" />
          </a>

          <span className="hidden text-[#414868] sm:inline" aria-hidden="true">
            ·
          </span>

          <div className="inline-flex items-center gap-2">
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center gap-1.5 text-[#A9B1D6] transition-colors hover:text-[#7DCFFF]"
            >
              <Mail className="h-3.5 w-3.5 text-[#7DCFFF]" />
              <span>{CONTACT.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copiar e-mail"
              className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] transition-colors duration-150 cursor-pointer ${
                copied
                  ? 'border-[#9ECE6A]/40 bg-[#9ECE6A]/10 text-[#9ECE6A]'
                  : 'border-[#292E42] bg-[#24283B] text-[#A9B1D6] hover:border-[#414868] hover:text-[#7AA2F7]'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
