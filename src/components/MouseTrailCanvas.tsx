import { useEffect, useRef } from 'react';

interface TrailNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
  hue: 'blue' | 'sky' | 'indigo';
}

const COLORS: Record<TrailNode['hue'], [number, number, number]> = {
  blue: [59, 130, 246],   // #3B82F6
  sky: [56, 189, 248],    // #38BDF8
  indigo: [37, 99, 235],  // #2563EB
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
    const hues: TrailNode['hue'][] = ['blue', 'sky', 'indigo'];
    let hueIdx = 0;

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
        vx: dx * 0.045 + (Math.random() - 0.5) * 0.35,
        vy: dy * 0.045 + (Math.random() - 0.5) * 0.35,
        radius: 26 + speed * 0.85,
        life: 0,
        maxLife: 34 + Math.random() * 14,
        hue: hues[hueIdx++ % hues.length],
      });

      if (nodes.length > 65) {
        nodes.splice(0, nodes.length - 65);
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

        // Interpolate along fast mouse movement so the trail stays fluid and continuous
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

        // Gently expand like soft blue nebula mist as it dissipates
        const currentRadius = n.radius * (1 + progress * 1.45);
        const [r, g, b] = COLORS[n.hue];
        const alpha = 0.085 * fade;

        const gradient = ctx.createRadialGradient(
          n.x,
          n.y,
          0,
          n.x,
          n.y,
          currentRadius,
        );
        gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha})`);
        gradient.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${alpha * 0.4})`);
        gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(n.x, n.y, currentRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle glowing ribbon connecting the newest trail points
      if (nodes.length > 2) {
        const recentStart = Math.max(0, nodes.length - 16);
        for (let i = recentStart + 1; i < nodes.length; i++) {
          const prev = nodes[i - 1];
          const curr = nodes[i];
          const dist = Math.hypot(curr.x - prev.x, curr.y - prev.y);
          if (dist > 140) continue;

          const progress = curr.life / curr.maxLife;
          const alpha = 0.14 * (1 - progress);
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = Math.max(1, 3.2 * (1 - progress));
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
