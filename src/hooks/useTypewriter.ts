import { useEffect, useState } from 'react';

interface UseTypewriterOptions {
  phrases: readonly string[];
  resetKey: string;
  typeSpeedMs?: number;
  deleteSpeedMs?: number;
  pauseMs?: number;
}

export function useTypewriter({
  phrases,
  resetKey,
  typeSpeedMs = 56,
  deleteSpeedMs = 30,
  pauseMs = 1850,
}: UseTypewriterOptions): string {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setPhraseIndex(0);
    setCharCount(0);
    setDeleting(false);
  }, [resetKey]);

  useEffect(() => {
    if (phrases.length === 0) return;
    const current = phrases[phraseIndex % phrases.length];
    let timeoutId: number;

    if (!deleting && charCount < current.length) {
      timeoutId = window.setTimeout(() => setCharCount((c) => c + 1), typeSpeedMs);
    } else if (!deleting && charCount === current.length) {
      timeoutId = window.setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && charCount > 0) {
      timeoutId = window.setTimeout(() => setCharCount((c) => c - 1), deleteSpeedMs);
    } else {
      setDeleting(false);
      setPhraseIndex((i) => (i + 1) % phrases.length);
    }

    return () => window.clearTimeout(timeoutId);
  }, [charCount, deleting, deleteSpeedMs, pauseMs, phraseIndex, phrases, typeSpeedMs]);

  if (phrases.length === 0) return '';
  return phrases[phraseIndex % phrases.length].slice(0, charCount);
}
