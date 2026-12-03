import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CONTACT, SITE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { Reveal } from './Reveal';

export function ContactFooter() {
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
    <footer
      id="contato"
      className="scroll-mt-24 border-t border-[#292E42] bg-[#16161E] pt-20 pb-12 sm:pt-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7AA2F7]">
            05 · Contato
          </p>
          <h2 className="mt-3 max-w-2xl text-2xl font-semibold leading-snug tracking-[-0.02em] text-[#C0CAF5] sm:text-3xl">
            {CONTACT.headline}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {/* GitHub */}
            <a
              href={CONTACT.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-[#292E42] bg-[#24283B] px-4 py-3.5 transition-all duration-150 hover:border-[#414868]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <GitHubIcon className="h-4 w-4 shrink-0 text-[#7AA2F7] transition-colors group-hover:text-[#7DCFFF]" />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#565F89]">
                    {CONTACT.github.label}
                  </p>
                  <p className="truncate font-mono text-xs text-[#C0CAF5] transition-colors group-hover:text-[#7AA2F7]">
                    {CONTACT.github.handle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#565F89] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7AA2F7]" />
            </a>

            {/* LinkedIn */}
            <a
              href={CONTACT.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-[#292E42] bg-[#24283B] px-4 py-3.5 transition-all duration-150 hover:border-[#414868]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <LinkedInIcon className="h-4 w-4 shrink-0 text-[#7AA2F7] transition-colors group-hover:text-[#7DCFFF]" />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#565F89]">
                    {CONTACT.linkedin.label}
                  </p>
                  <p className="truncate font-mono text-xs text-[#C0CAF5] transition-colors group-hover:text-[#7AA2F7]">
                    {CONTACT.linkedin.handle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#565F89] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7AA2F7]" />
            </a>

            {/* E-mail + Copiar */}
            <div className="flex items-center justify-between gap-2 rounded-xl border border-[#292E42] bg-[#24283B] px-4 py-3.5 transition-colors duration-150 hover:border-[#414868]">
              <a
                href={`mailto:${CONTACT.email}`}
                className="group flex min-w-0 flex-1 items-center gap-3"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#7DCFFF]" />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#565F89]">E-mail</p>
                  <p className="truncate font-mono text-xs text-[#C0CAF5] transition-colors group-hover:text-[#7DCFFF]">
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
                    ? 'border-[#9ECE6A]/40 bg-[#9ECE6A]/10 text-[#9ECE6A]'
                    : 'border-[#292E42] bg-[#1A1B26] text-[#A9B1D6] hover:border-[#414868] hover:text-[#7AA2F7]'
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

          <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-[#292E42] pt-8 font-mono text-xs text-[#565F89] sm:flex-row sm:items-center">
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
