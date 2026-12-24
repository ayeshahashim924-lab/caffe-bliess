import React, { useEffect, useRef, useState } from 'react';

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  rotation: number;
  spin: number;
}

const SPARKLE_COLORS = ['#f5c76a', '#f6e7d0', '#ffb8c6', '#ffd98e'];

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const particles: SparkleParticle[] = [];

    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const spawnSparkles = (x: number, y: number, count: number, spread = 1.6) => {
      if (prefersReduced) return;
      for (let i = 0; i < count; i++) {
        if (particles.length > 75) particles.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.3 + Math.random() * 1.1) * spread;
        particles.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.35,
          size: 2.2 + Math.random() * 3.4,
          alpha: 0.95,
          decay: 0.025 + Math.random() * 0.02,
          color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
          rotation: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.14,
        });
      }
    };

    // Touch tap sparkles on touch devices
    const handleTouchStart = (e: TouchEvent) => {
      if (prefersReduced) return;
      const touch = e.touches[0];
      if (touch) {
        spawnSparkles(touch.clientX, touch.clientY, 12, 2.2);
      }
    };
    window.addEventListener('touchstart', handleTouchStart, { passive: true });

    let rafId = 0;
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastSpawnX = -100;
    let lastSpawnY = -100;

    if (isFinePointer && !prefersReduced) {
      setEnabled(true);
      document.documentElement.classList.add('has-custom-cursor');
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!isFinePointer || prefersReduced) return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      const dist = Math.hypot(mouseX - lastSpawnX, mouseY - lastSpawnY);
      if (dist > 14) {
        spawnSparkles(mouseX, mouseY, 2, 0.9);
        lastSpawnX = mouseX;
        lastSpawnY = mouseY;
      }

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        setCursorLabel(cursorTarget.getAttribute('data-cursor') || 'View');
      } else if (target?.closest('a, button, [role="button"]')) {
        setCursorLabel('View');
      } else {
        setCursorLabel(null);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsPressed(true);
      spawnSparkles(e.clientX, e.clientY, 8, 1.8);
    };

    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => setIsVisible(false);

    if (isFinePointer && !prefersReduced) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('mousedown', handleMouseDown);
      window.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('mouseleave', handleMouseLeave);
    }

    const renderLoop = () => {
      if (isFinePointer && !prefersReduced) {
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;

        if (dotRef.current) {
          dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        }
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        }
      }

      if (ctx && canvas) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.rotation += p.spin;
          p.alpha -= p.decay;

          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;

          // Draw crisp 4-point glitter sparkle
          const s = p.size;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.lineTo(s * 0.28, -s * 0.28);
          ctx.lineTo(s, 0);
          ctx.lineTo(s * 0.28, s * 0.28);
          ctx.lineTo(0, s);
          ctx.lineTo(-s * 0.28, s * 0.28);
          ctx.lineTo(-s, 0);
          ctx.lineTo(-s * 0.28, -s * 0.28);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9998]"
      />

      {enabled && (
        <>
          {/* Outer smooth-lagging golden ring with mix-blend-mode + warm gold aura */}
          <div
            ref={ringRef}
            aria-hidden="true"
            className={`pointer-events-none fixed left-0 top-0 z-[9999] -ml-[22px] -mt-[22px] flex items-center justify-center rounded-full transition-[width,height,margin,opacity,background-color,border-color] duration-200 ease-out ${
              !isVisible ? 'opacity-0' : 'opacity-100'
            } ${
              cursorLabel
                ? '-ml-[38px] -mt-[38px] h-[76px] w-[76px] border border-[#f5c76a] bg-[#1b0f0a]/80 shadow-[0_0_24px_rgba(245,199,106,0.45)] backdrop-blur-xs'
                : 'h-[44px] w-[44px] border-[1.5px] border-[#f5c76a]/85 shadow-[0_0_16px_rgba(245,199,106,0.35)] mix-blend-difference'
            } ${isPressed ? 'scale-90' : 'scale-100'}`}
          >
            {cursorLabel && (
              <span className="text-[11px] font-medium tracking-wider text-[#f5c76a]">
                {cursorLabel}
              </span>
            )}
          </div>

          {/* Inner glowing golden dot */}
          <div
            ref={dotRef}
            aria-hidden="true"
            className={`pointer-events-none fixed left-0 top-0 z-[10000] -ml-[5px] -mt-[5px] h-[10px] w-[10px] rounded-full bg-[#f5c76a] shadow-[0_0_14px_3px_rgba(245,199,106,0.85)] transition-opacity duration-150 ${
              !isVisible || cursorLabel ? 'opacity-0' : 'opacity-100'
            }`}
          />
        </>
      )}
    </>
  );
};
