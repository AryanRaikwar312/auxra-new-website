import React, { useEffect, useRef } from 'react';

export interface PredictiveArcCanvasProps {
  variant?: 'signal-particles' | string;
  mode?: 'dark' | 'light';
  speed?: number;
  hue?: number;
  saturation?: number;
  brightness?: number;
  className?: string;
}

export const PredictiveArcCanvas: React.FC<PredictiveArcCanvasProps> = ({
  variant = 'signal-particles',
  mode = 'dark',
  speed = 1.0,
  hue = 0,
  saturation = 1.0,
  brightness = 1.0,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animId = 0;
    let time = 0;
    let isVisible = true;

    const spacing = 16;
    const dotRadius = 1.5;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      if (!ctx || width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      const cols = Math.floor(width / spacing);
      const rows = Math.floor(height / spacing);

      const offsetX = (width - cols * spacing) / 2;
      const offsetY = (height - rows * spacing) / 2;

      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = offsetX + i * spacing;
          const y = offsetY + j * spacing;

          const nx = i * 0.1;
          const ny = j * 0.1;

          const wave1 = Math.sin(nx + time * 0.5) * Math.cos(ny - time * 0.3);
          const wave2 = Math.sin(nx * 0.5 - ny * 0.5 + time * 0.8);
          const value = wave1 + wave2;

          if (value > 0.1) {
            ctx.beginPath();
            ctx.arc(x, y, dotRadius, 0, Math.PI * 2);

            const highlightCheck = Math.sin(i * 12.34) * Math.cos(j * 56.78);

            if (highlightCheck > 0.98) {
              ctx.fillStyle = '#3b82f6'; // Electric blue highlight
            } else if (highlightCheck < -0.98) {
              ctx.fillStyle = '#8b5cf6'; // Purple highlight
            } else {
              const alpha = Math.min(0.65, (value - 0.1) * 0.85);
              ctx.fillStyle =
                mode === 'light'
                  ? `rgba(71, 85, 105, ${alpha * 0.75})`
                  : `rgba(148, 163, 184, ${alpha})`;
            }

            ctx.fill();
          }
        }
      }

      time += 0.02 * speed;
      if (isVisible && !document.hidden) {
        animId = requestAnimationFrame(draw);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? true;
      if (isVisible && !animId) {
        animId = requestAnimationFrame(draw);
      } else if (!isVisible && animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      }
    });
    intersectionObserver.observe(container);

    const handleVisibility = () => {
      if (document.hidden && animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      } else if (!document.hidden && isVisible && !animId) {
        animId = requestAnimationFrame(draw);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    resize();
    animId = requestAnimationFrame(draw);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [mode, speed, variant]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{
        background: mode === 'light' ? '#eef1f6' : '#0a0a0a',
        filter: `hue-rotate(${hue}deg) saturate(${saturation}) brightness(${brightness})`,
      }}
    >
      <canvas ref={canvasRef} className="block w-full h-full opacity-80 pointer-events-none" />
    </div>
  );
};
