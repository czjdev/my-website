import { useEffect, useRef } from 'react';
import { palette } from '../../theme/constants';
import { useTheme } from '../../theme/useTheme';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

const COLOR_TRANSITION_MS = 300;

function parseRgba(input: string): [number, number, number, number] {
  const m = input.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/);
  if (!m) return [192, 132, 252, 0.6];
  return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function getCount(width: number) {
  return width < 768 ? 20 : 60;
}

function initParticles(count: number, w: number, h: number): Particle[] {
  const arr: Particle[] = [];
  for (let i = 0; i < count; i++) {
    arr.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: 0.8 + Math.random() * 1.8,
      alpha: 0.35 + Math.random() * 0.5,
    });
  }
  return arr;
}

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolved } = useTheme();
  const resolvedRef = useRef(resolved);

  useEffect(() => {
    resolvedRef.current = resolved;
  }, [resolved]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let rafId = 0;
    let resizeTimer: number | undefined;

    // For smooth color transition between themes
    let lastTheme = resolvedRef.current;
    let transitionStart = 0;
    let prevColor = parseRgba(palette[lastTheme].particle);
    let nextColor = prevColor;

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = initParticles(getCount(width), width, height);
    };

    const render = (now: number) => {
      // Detect theme change → start color transition
      const currentTheme = resolvedRef.current;
      if (currentTheme !== lastTheme) {
        prevColor = nextColor;
        nextColor = parseRgba(palette[currentTheme].particle);
        transitionStart = now;
        lastTheme = currentTheme;
      }

      const t = transitionStart
        ? Math.min(1, (now - transitionStart) / COLOR_TRANSITION_MS)
        : 1;
      const [pr, pg, pb, pa] = prevColor;
      const [nr, ng, nb, na] = nextColor;
      const r = lerp(pr, nr, t);
      const g = lerp(pg, ng, t);
      const b = lerp(pb, nb, t);
      const a = lerp(pa, na, t);
      if (t >= 1) {
        prevColor = nextColor;
      }

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -5) p.x = width + 5;
        else if (p.x > width + 5) p.x = -5;
        if (p.y < -5) p.y = height + 5;
        else if (p.y > height + 5) p.y = -5;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r | 0}, ${g | 0}, ${b | 0}, ${a * p.alpha})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    const start = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(render);
    };

    const stop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => setup(), 150);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') stop();
      else start();
    };

    setup();
    start();
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stop();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.clearTimeout(resizeTimer);
    };
  }, []);

  if (prefersReducedMotion()) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      role="presentation"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
