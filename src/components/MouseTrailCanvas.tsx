import { useEffect, useRef } from 'react';

interface TrailNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  tone: 'sand' | 'champagne' | 'gold';
}

const COLORS: Record<TrailNode['tone'], [number, number, number]> = {
  sand: [214, 185, 140],       // #D6B98C
  champagne: [232, 211, 176],  // #E8D3B0
  gold: [201, 164, 97],        // #C9A461
};

export function MouseTrailCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let running = false;

    const nodes: TrailNode[] = [];
    let lastX: number | null = null;
    let lastY: number | null = null;
    const tones: TrailNode['tone'][] = ['sand', 'champagne', 'gold'];
    let toneIdx = 0;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (!canvas || !ctx) return;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnNode(x: number, y: number, dx: number, dy: number) {
      const speed = Math.min(Math.hypot(dx, dy), 36);
      nodes.push({
        x,
        y,
        vx: dx * 0.04 + (Math.random() - 0.5) * 0.3,
        vy: dy * 0.04 + (Math.random() - 0.5) * 0.3,
        radius: 26 + speed * 0.85,
        life: 0,
        maxLife: 34 + Math.random() * 14,
        tone: tones[toneIdx++ % tones.length],
      });

      if (nodes.length > 60) {
        nodes.splice(0, nodes.length - 60);
      }
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType === 'touch') return;
      const x = event.clientX;
      const y = event.clientY;

      if (lastX === null || lastY === null) {
        spawnNode(x, y, 0, 0);
      } else {
        const dx = x - lastX;
        const dy = y - lastY;
        const dist = Math.hypot(dx, dy);
        const steps = Math.min(Math.max(1, Math.floor(dist / 16)), 5);
        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          spawnNode(lastX + dx * t, lastY + dy * t, dx / steps, dy / steps);
        }
      }

      lastX = x;
      lastY = y;

      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(render);
      }
    }

    function onPointerLeave() {
      lastX = null;
      lastY = null;
    }

    function render() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = nodes.length - 1; i >= 0; i--) {
        const n = nodes[i];
        n.life += 1;

        if (n.life >= n.maxLife) {
          nodes.splice(i, 1);
          continue;
        }

        const progress = n.life / n.maxLife;
        const fade = (1 - progress) * (1 - progress);
        n.x += n.vx;
        n.y += n.vy;
        n.vx *= 0.96;
        n.vy *= 0.96;

        const currentRadius = n.radius * (1 + progress * 1.4);
        const [r, g, b] = COLORS[n.tone];
        const alpha = 0.08 * fade;

        const gradient = ctx.createRadialGradient(
          n.x,
          n.y,
          0,
          n.x,
          n.y,
          currentRadius,
        );
        gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha})`);
        gradient.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${alpha * 0.42})`);
        gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(n.x, n.y, currentRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft golden-sand luminous ribbon connecting the newest points
      if (nodes.length > 2) {
        const recentStart = Math.max(0, nodes.length - 16);
        for (let i = recentStart + 1; i < nodes.length; i++) {
          const prev = nodes[i - 1];
          const curr = nodes[i];
          const dist = Math.hypot(curr.x - prev.x, curr.y - prev.y);
          if (dist > 140) continue;

          const progress = curr.life / curr.maxLife;
          const alpha = 0.25 * (1 - progress);
          ctx.strokeStyle = `rgba(214, 185, 140, ${alpha})`;
          ctx.lineWidth = Math.max(1, 3 * (1 - progress));
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }
      }

      if (nodes.length > 0) {
        rafId = window.requestAnimationFrame(render);
      } else {
        running = false;
      }
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
