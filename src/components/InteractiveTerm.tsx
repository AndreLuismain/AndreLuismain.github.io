import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { TRANSLATIONS, type Language, type TermKey } from '../data/i18n';

interface InteractiveTermProps {
  termKey: TermKey;
  lang: Language;
  children?: ReactNode;
  className?: string;
}

export function InteractiveTerm({
  termKey,
  lang,
  children,
  className = '',
}: InteractiveTermProps) {
  const [open, setOpen] = useState(false);
  const [align, setAlign] = useState<'center' | 'left' | 'right'>('center');
  const triggerRef = useRef<HTMLSpanElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const popoverId = useId();

  const data = TRANSLATIONS[lang].terms[termKey];

  function computeAlignment() {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vw = window.innerWidth;
    if (rect.left < 160) {
      setAlign('left');
    } else if (vw - rect.right < 160) {
      setAlign('right');
    } else {
      setAlign('center');
    }
  }

  function handleOpen() {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    computeAlignment();
    setOpen(true);
  }

  function handleDelayedClose() {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 150);
  }

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const positionClass =
    align === 'left'
      ? 'left-0'
      : align === 'right'
        ? 'right-0'
        : 'left-1/2 -translate-x-1/2';

  return (
    <span
      ref={triggerRef}
      className="relative inline-block"
      onMouseEnter={handleOpen}
      onMouseLeave={handleDelayedClose}
    >
      <motion.button
        type="button"
        whileTap={{ scale: 0.96 }}
        onClick={(e) => {
          e.stopPropagation();
          if (open) {
            setOpen(false);
          } else {
            handleOpen();
          }
        }}
        aria-expanded={open}
        aria-describedby={open ? popoverId : undefined}
        className={`cursor-pointer border-b border-dotted border-sky-400/80 font-semibold text-sky-300 transition-colors duration-150 hover:border-sky-300 hover:text-sky-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${className}`}
      >
        {children ?? data.label}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={popoverId}
            role="tooltip"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={handleOpen}
            onMouseLeave={handleDelayedClose}
            className={`absolute bottom-full z-50 mb-3 w-72 max-w-[85vw] rounded-2xl border border-blue-400/30 bg-[#0B1224]/95 p-4 text-left backdrop-blur-xl shadow-[0_20px_50px_rgba(2,6,23,0.92),0_0_30px_rgba(59,130,246,0.2)] sm:w-80 ${positionClass}`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-blue-500/15 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-sky-300">
                <Sparkles className="h-3 w-3 shrink-0" />
                {data.badge}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen(false);
                }}
                aria-label="Fechar popup"
                className="cursor-pointer rounded-md p-0.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mt-2.5 text-sm font-semibold leading-snug text-white">
              {data.fullName}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              {data.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
