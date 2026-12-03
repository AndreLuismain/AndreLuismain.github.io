import { useMemo } from 'react';

interface StarSpec {
  id: number;
  top: string;
  left: string;
  size: number;
  duration: string;
  delay: string;
  isGold: boolean;
}

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export function TwinklingStars() {
  const stars = useMemo<StarSpec[]>(() => {
    return Array.from({ length: 58 }, (_, i) => {
      const r1 = seededRandom(i + 1);
      const r2 = seededRandom(i + 101);
      const r3 = seededRandom(i + 201);
      const r4 = seededRandom(i + 301);
      const r5 = seededRandom(i + 401);

      return {
        id: i,
        top: `${(r1 * 98 + 1).toFixed(2)}%`,
        left: `${(r2 * 98 + 1).toFixed(2)}%`,
        size: r3 > 0.78 ? 2.6 : r3 > 0.35 ? 1.8 : 1.2,
        duration: `${(3.6 + r4 * 4.8).toFixed(2)}s`,
        delay: `${(r5 * 6.5).toFixed(2)}s`,
        isGold: i % 3 === 0,
      };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {stars.map((star) => (
        <span
          key={star.id}
          className="animate-star-twinkle absolute rounded-full"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: star.duration,
            animationDelay: star.delay,
            backgroundColor: star.isGold ? '#E8D3B0' : '#F7F5F0',
            boxShadow: star.isGold
              ? '0 0 8px rgba(214, 185, 140, 0.55)'
              : '0 0 6px rgba(247, 245, 240, 0.38)',
          }}
        />
      ))}
    </div>
  );
}
