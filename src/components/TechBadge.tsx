import { useState } from 'react';
import { getTechGlowStyle } from '../data/i18n';

interface TechBadgeProps {
  label: string;
  size?: 'sm' | 'xs';
}

export function TechBadge({ label, size = 'sm' }: TechBadgeProps) {
  const [hovered, setHovered] = useState(false);
  const glow = getTechGlowStyle(label);

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      tabIndex={0}
      style={
        hovered
          ? {
              borderColor: glow.border,
              backgroundColor: glow.bg,
              color: glow.text,
              boxShadow: glow.shadow,
            }
          : undefined
      }
      className={`inline-flex items-center gap-1.5 rounded-full border border-[#D6B98C]/[0.16] bg-white/[0.04] font-mono text-[#E8D3B0]/85 transition-all duration-200 select-none outline-none ${
        size === 'xs' ? 'px-2.5 py-0.5 text-[11px]' : 'px-3 py-1 text-xs'
      }`}
    >
      <span
        aria-hidden="true"
        style={{
          backgroundColor: hovered ? glow.accent : 'rgba(214, 185, 140, 0.55)',
          boxShadow: hovered ? `0 0 8px ${glow.accent}` : 'none',
        }}
        className="h-1.5 w-1.5 rounded-full transition-all duration-200"
      />
      <span>{label}</span>
    </span>
  );
}
