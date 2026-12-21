import { useEffect, useRef } from 'react';
import type { ThemeMode } from '../types/portfolio';

interface CosmicParticlesCanvasProps {
  theme: ThemeMode;
}

interface Particle {
  baseX: number;
  baseY: number;
  z: number;
  size: number;
  phase: number;
  speed: number;
  colorType: 'core' | 'mid' | 'outer';
}

export default function CosmicParticlesCanvas({
  theme,
}: CosmicParticlesCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const count = 900;
    const coreParticles: Particle[] = [];
    const midParticles: Particle[] = [];
    const outerParticles: Particle[] = [];

    for (let i = 0; i < count; i++) {
      const t = i / count;
      const r1 = Math.sin(i * 12.9898) * 43758.5453;
      const rand1 = r1 - Math.floor(r1);
      const r2 = Math.sin(i * 78.233 + 1.7) * 28411.123;
      const rand2 = r2 - Math.floor(r2);
      const r3 = Math.sin(i * 39.425 + 4.2) * 19283.741;
      const rand3 = r3 - Math.floor(r3);

      const spineX = 0.52 + Math.sin(t * Math.PI * 1.45 + 0.6) * 0.045;
      const spread = (0.025 + (1 - t * 0.55) * 0.09) * Math.pow(rand1, 0.8);
      const angle = rand2 * Math.PI * 2;

      const x = spineX + Math.cos(angle) * spread;
      const y = 0.08 + t * 0.8 + Math.sin(angle) * spread * 0.35;
      const z = (rand3 - 0.5) * 2;

      const distFromCore = Math.abs(x - spineX);
      const colorType: Particle['colorType'] =
        distFromCore < 0.025 && t > 0.38
          ? 'core'
          : distFromCore < 0.065
            ? 'mid'
            : 'outer';

      const particle: Particle = {
        baseX: x,
        baseY: y,
        z,
        size:
          colorType === 'core'
            ? rand3 * 1.85 + 1.05
            : colorType === 'mid'
              ? rand3 * 1.35 + 0.7
              : rand3 * 1.05 + 0.4,
        phase: rand1 * Math.PI * 2,
        speed: 0.45 + rand2 * 0.8,
        colorType,
      };

      if (colorType === 'core') coreParticles.push(particle);
      else if (colorType === 'mid') midParticles.push(particle);
      else outerParticles.push(particle);
    }

    let width = 0;
    let height = 0;
    let animId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const drawBatch = (batch: Particle[], color: string, time: number) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      for (const p of batch) {
        const wave = Math.sin(time * p.speed + p.phase) * 0.012;
        const driftY = Math.cos(time * p.speed * 0.7 + p.phase) * 0.009;
        const depthScale = 1 + p.z * 0.25;
        const px =
          (p.baseX + wave + smoothX * 0.028 * (p.z + 1.2)) * width;
        const py =
          (p.baseY + driftY + smoothY * 0.022 * (p.z + 1.2)) * height;
        const r = Math.max(0.5, p.size * depthScale);
        ctx.moveTo(px + r, py);
        ctx.arc(px, py, r, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const render = (now: number) => {
      if (!isVisible || !isTabVisible) {
        animId = 0;
        return;
      }

      const time = prefersReducedMotion ? 0 : now * 0.001;
      smoothX += (pointerX - smoothX) * 0.05;
      smoothY += (pointerY - smoothY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const glowX = width * (0.49 + smoothX * 0.02);
      const glowY = height * (0.64 + smoothY * 0.02);
      const grad = ctx.createRadialGradient(
        glowX,
        glowY,
        10,
        glowX,
        glowY,
        Math.min(width, height) * 0.42,
      );

      if (theme === 'light') {
        grad.addColorStop(0, 'rgba(79, 70, 229, 0.22)');
        grad.addColorStop(0.45, 'rgba(59, 130, 246, 0.1)');
        grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
      } else {
        grad.addColorStop(0, 'rgba(129, 140, 248, 0.34)');
        grad.addColorStop(0.42, 'rgba(59, 130, 246, 0.15)');
        grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      }

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      if (theme === 'light') {
        drawBatch(outerParticles, 'rgba(99, 102, 241, 0.28)', time);
        drawBatch(midParticles, 'rgba(79, 70, 229, 0.55)', time);
        drawBatch(coreParticles, 'rgba(67, 56, 202, 0.85)', time);
      } else {
        drawBatch(outerParticles, 'rgba(59, 130, 246, 0.38)', time);
        drawBatch(midParticles, 'rgba(99, 130, 255, 0.76)', time);
        drawBatch(coreParticles, 'rgba(224, 231, 255, 0.94)', time);
      }

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(render);
      }
    };

    const startLoop = () => {
      if (!animId && isVisible && isTabVisible) {
        animId = window.requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
      },
      { threshold: 0.01 },
    );

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
    };

    resize();
    observer.observe(canvas);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    startLoop();

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hero-particles-canvas"
    />
  );
}
