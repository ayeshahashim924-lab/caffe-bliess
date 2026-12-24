import React, { useEffect, useRef } from 'react';

interface Particle {
  type: 'glitter' | 'bean';
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  alpha: number;
  twinklePhase: number;
  color: string;
}

export const AmbientParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const particles: Particle[] = [];
    const GLITTER_COLORS = ['#f5c76a', '#f6e7d0', '#ffb8c6', '#d99a5b'];

    const initParticles = () => {
      particles.length = 0;
      const width = window.innerWidth;
      const height = window.innerHeight;
      const count = width < 768 ? 20 : 34;

      for (let i = 0; i < count; i++) {
        const isBean = i % 5 === 0;
        particles.push({
          type: isBean ? 'bean' : 'glitter',
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.22,
          vy: isBean ? 0.14 + Math.random() * 0.16 : -0.08 - Math.random() * 0.16,
          size: isBean ? 6 + Math.random() * 4 : 1.4 + Math.random() * 2.2,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.008,
          alpha: isBean ? 0.14 + Math.random() * 0.12 : 0.25 + Math.random() * 0.4,
          twinklePhase: Math.random() * Math.PI * 2,
          color: GLITTER_COLORS[i % GLITTER_COLORS.length],
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let tick = 0;

    const draw = () => {
      tick += 0.025;
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.type === 'bean') {
          ctx.globalAlpha = p.alpha;
          // Stylized roasted coffee bean silhouette
          ctx.fillStyle = '#3b2115';
          ctx.strokeStyle = 'rgba(217, 154, 91, 0.35)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.68, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Bean center seam
          ctx.beginPath();
          ctx.moveTo(-p.size * 0.72, 0);
          ctx.quadraticCurveTo(0, p.size * 0.24, p.size * 0.72, 0);
          ctx.strokeStyle = 'rgba(245, 199, 106, 0.25)';
          ctx.stroke();
        } else {
          const twinkle = 0.45 + 0.55 * Math.sin(tick + p.twinklePhase);
          ctx.globalAlpha = p.alpha * twinkle;
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5]"
    />
  );
};
