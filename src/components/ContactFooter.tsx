import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CONTACT, SITE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { Reveal } from './Reveal';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const isPlaceholderLinkedin = CONTACT.linkedin.url.startsWith('[');
  const isPlaceholderEmail = CONTACT.email.startsWith('[');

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
    <footer
      id="contato"
      className="scroll-mt-24 border-t border-white/[0.06] pt-20 pb-12 sm:pt-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-emerald-400/90">
            05 · Contato
          </p>
          <h2 className="mt-3 max-w-2xl text-2xl font-semibold leading-snug tracking-[-0.02em] text-zinc-100 sm:text-3xl">
            {CONTACT.headline}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {/* GitHub */}
            <a
              href={CONTACT.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#14171C] px-4 py-3.5 transition-all duration-150 hover:border-white/[0.16] hover:bg-[#171B21]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <GitHubIcon className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-zinc-100" />
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">{CONTACT.github.label}</p>
                  <p className="truncate font-mono text-xs text-zinc-200">
                    {CONTACT.github.handle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
            </a>

            {/* LinkedIn */}
            <a
              href={isPlaceholderLinkedin ? '#contato' : CONTACT.linkedin.url}
              target={isPlaceholderLinkedin ? undefined : '_blank'}
              rel={isPlaceholderLinkedin ? undefined : 'noopener noreferrer'}
              title={
                isPlaceholderLinkedin
                  ? 'Atualize CONTACT.linkedin em src/data/portfolio.ts'
                  : 'Abrir perfil no LinkedIn'
              }
              className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#14171C] px-4 py-3.5 transition-all duration-150 hover:border-white/[0.16] hover:bg-[#171B21]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <LinkedInIcon className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-zinc-100" />
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">
                    {CONTACT.linkedin.label}
                  </p>
                  <p className="truncate font-mono text-xs text-zinc-200">
                    {CONTACT.linkedin.handle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
            </a>

            {/* E-mail + Copiar */}
            <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#14171C] px-4 py-3.5 transition-colors duration-150 hover:border-white/[0.16]">
              <a
                href={isPlaceholderEmail ? '#contato' : `mailto:${CONTACT.email}`}
                className="flex min-w-0 flex-1 items-center gap-3"
              >
                <Mail className="h-4 w-4 shrink-0 text-zinc-400" />
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">E-mail</p>
                  <p className="truncate font-mono text-xs text-zinc-200">
                    {CONTACT.email}
                  </p>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copiar endereço de e-mail"
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[11px] transition-all duration-150 cursor-pointer ${
                  copied
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                    : 'border-white/[0.08] bg-white/[0.03] text-zinc-300 hover:border-white/[0.18] hover:text-white'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-8 font-mono text-xs text-zinc-500 sm:flex-row sm:items-center">
            <p>
              © {SITE.copyrightYear} {SITE.name}
            </p>
            <p>{SITE.location}</p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
