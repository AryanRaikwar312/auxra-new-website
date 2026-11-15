import React, { useEffect, useRef } from 'react';

export interface ConstellationFieldProps {
  variant?: 'particle-drift' | 'gateway-flow' | 'constellation-field';
  mode?: 'light' | 'dark';
  speed?: number;
  size?: number;
  length?: number;
  density?: number;
  opacity?: number;
  hue?: number;
  saturation?: number;
  brightness?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const ConstellationField: React.FC<ConstellationFieldProps> = ({
  variant = 'particle-drift',
  mode = 'light',
  speed = 1.00,
  size = 1.00,
  length = 1.00,
  density = 1.00,
  opacity = 1.00,
  hue = 0,
  saturation = 1.00,
  brightness = 1.00,
  className = '',
  style = {},
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const isLight = mode === 'light';
    const primaryBlue = isLight ? '38, 39, 192' : '96, 165, 250'; // auxra royal blue
    const mutedInk = isLight ? '36, 48, 68' : '255, 255, 255';

    // ==========================================
    // VARIANT: GATEWAY-FLOW
    // ==========================================
    if (variant === 'gateway-flow') {
      interface GatewayPath {
        isLeft: boolean;
        startY: number;
        particles: {
          t: number;
          speed: number;
        }[];
      }

      interface Explosion {
        x: number;
        y: number;
        radius: number;
        life: number;
      }

      let explosions: Explosion[] = [];
      let paths: GatewayPath[] = [];

      const handleResize = () => {
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        width = rect.width || window.innerWidth;
        height = rect.height || window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(dpr, dpr);
        initPaths();
      };

      const handleClick = (e: MouseEvent) => {
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        explosions.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          radius: 0,
          life: 1,
        });
      };

      const initPaths = () => {
        paths = [];
        const numPaths = Math.max(20, Math.round(80 * density));
        for (let i = 0; i < numPaths; i++) {
          paths.push({
            isLeft: i % 2 === 0,
            startY: (i / numPaths) * height * 1.4 - height * 0.2,
            particles: [
              {
                t: Math.random(),
                speed: (0.0015 + Math.random() * 0.002) * speed,
              },
            ],
          });
        }
      };

      const getBezierPoint = (
        t: number,
        p0: { x: number; y: number },
        p1: { x: number; y: number },
        p2: { x: number; y: number },
        p3: { x: number; y: number }
      ) => {
        const u = 1 - t;
        return {
          x:
            u ** 3 * p0.x +
            3 * u ** 2 * t * p1.x +
            3 * u * t ** 2 * p2.x +
            t ** 3 * p3.x,
          y:
            u ** 3 * p0.y +
            3 * u ** 2 * t * p1.y +
            3 * u * t ** 2 * p2.y +
            t ** 3 * p3.y,
        };
      };

      window.addEventListener('resize', handleResize);
      window.addEventListener('click', handleClick);
      handleResize();

      let isVisible = true;
      const renderGatewayFlow = () => {
        if (!isVisible) {
          animationFrameId = 0;
          return;
        }
        ctx.clearRect(0, 0, width, height);
        const centerX = width / 2;
        const centerY = height / 2;

        explosions.forEach((exp) => {
          exp.radius += 15;
          exp.life -= 0.015;
        });
        explosions = explosions.filter((exp) => exp.life > 0);

        paths.forEach((path) => {
          const p0 = { x: path.isLeft ? 0 : width, y: path.startY };
          const p1 = {
            x: path.isLeft ? centerX * 0.5 : width - centerX * 0.5,
            y: path.startY,
          };
          const p2 = {
            x: path.isLeft ? centerX * 0.8 : width - centerX * 0.8,
            y: centerY,
          };
          const p3 = { x: centerX, y: centerY };

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
          ctx.strokeStyle = isLight
            ? `rgba(${primaryBlue}, 0.22)`
            : `rgba(255, 255, 255, 0.35)`;
          ctx.lineWidth = 1.2 * size;
          ctx.setLineDash([2, 5]);
          ctx.stroke();
          ctx.setLineDash([]);

          path.particles.forEach((p) => {
            p.t += p.speed;
            if (p.t > 1) {
              p.t = 0;
              path.startY += (Math.random() - 0.5) * 10;
            }

            const pos = getBezierPoint(p.t, p0, p1, p2, p3);

            let dxTotal = 0;
            let dyTotal = 0;
            explosions.forEach((exp) => {
              const dx = pos.x - exp.x;
              const dy = pos.y - exp.y;
              const dist = Math.hypot(dx, dy);
              if (dist < exp.radius + 120 && dist > exp.radius - 120) {
                const force = (1 - Math.abs(dist - exp.radius) / 120) * exp.life;
                dxTotal += (dx / dist) * force * 80;
                dyTotal += (dy / dist) * force * 80;
              }
            });

            pos.x += dxTotal;
            pos.y += dyTotal;

            const particleSize = 3.2 * size;
            ctx.fillStyle = isLight
              ? `rgba(${primaryBlue}, 0.90)`
              : `rgba(${mutedInk}, 0.85)`;
            ctx.fillRect(
              pos.x - particleSize / 2,
              pos.y - particleSize / 2,
              particleSize,
              particleSize
            );
          });
        });

        animationFrameId = requestAnimationFrame(renderGatewayFlow);
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible && !animationFrameId) {
            animationFrameId = requestAnimationFrame(renderGatewayFlow);
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(canvas);

      animationFrameId = requestAnimationFrame(renderGatewayFlow);

      return () => {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        observer.disconnect();
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('click', handleClick);
      };
    }

    // ==========================================
    // VARIANT: PARTICLE-DRIFT (DEFAULT)
    // ==========================================
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*()'.split('');
    const mouse = { x: -1000, y: -1000 };

    interface NodeItem {
      x: number;
      y: number;
      vy: number;
      char: string;
    }

    interface BeamItem {
      x: number;
      y: number;
      length: number;
      speed: number;
      opacity: number;
    }

    let nodes: NodeItem[] = [];
    let beams: BeamItem[] = [];

    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      initParticles();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    const initParticles = () => {
      const nodeCount = Math.max(16, Math.round(90 * density));
      const beamCount = Math.max(6, Math.round(25 * density));

      nodes = Array.from({ length: nodeCount }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: (Math.random() * 0.4 + 0.1) * (speed / 0.3),
        char: chars[Math.floor(Math.random() * chars.length)],
      }));

      beams = Array.from({ length: beamCount }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        length: (Math.random() * 100 + 50) * length,
        speed: (Math.random() * 6 + 3) * (speed / 0.30),
        opacity: Math.random() * 0.5 + 0.3,
      }));
    };

    handleResize();

    let isVisible = true;
    const renderParticleDrift = () => {
      if (!isVisible) {
        animationFrameId = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);

      // 1. Upward Beams
      beams.forEach((b) => {
        b.y -= b.speed;
        if (b.y + b.length < 0) {
          b.y = height + 100;
          b.x = Math.random() * width;
        }
        const grad = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.length);
        grad.addColorStop(0, `rgba(${primaryBlue}, ${b.opacity * 0.75})`);
        grad.addColorStop(1, 'transparent');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5 * size;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x, b.y + b.length);
        ctx.stroke();
      });

      // 2. Interactive Nodes (ASCII)
      ctx.font = `${Math.round(11 * size)}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const maxDist = 120 * length;
      ctx.lineWidth = 0.5 * size;

      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const d = Math.hypot(n1.x - n2.x, n1.y - n2.y);
          if (d < maxDist) {
            const alpha = (isLight ? 0.22 : 0.15) * (1 - d / maxDist);
            ctx.strokeStyle = `rgba(${primaryBlue}, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        n.y += n.vy;
        if (n.y > height + 20) {
          n.y = -20;
          n.x = Math.random() * width;
        }

        const dist = Math.hypot(mouse.x - n.x, mouse.y - n.y);

        if (dist < 180 || Math.random() > 0.985) {
          n.char = chars[Math.floor(Math.random() * chars.length)];
        }

        if (dist < 180) {
          const tetherAlpha = 0.45 * (1 - dist / 180);
          ctx.strokeStyle = `rgba(${primaryBlue}, ${tetherAlpha})`;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.fillStyle =
          dist < 180
            ? `rgba(${primaryBlue}, 0.95)`
            : `rgba(${mutedInk}, ${isLight ? 0.35 : 0.45})`;
        ctx.fillText(n.char, n.x, n.y);
      });

      animationFrameId = requestAnimationFrame(renderParticleDrift);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animationFrameId) {
          animationFrameId = requestAnimationFrame(renderParticleDrift);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    animationFrameId = requestAnimationFrame(renderParticleDrift);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [variant, mode, speed, size, length, density]);

  const filterStyle =
    hue !== 0 || saturation !== 1 || brightness !== 1
      ? `hue-rotate(${hue}deg) saturate(${saturation}) brightness(${brightness})`
      : undefined;

  return (
    <div
      className={`relative w-full h-full pointer-events-none ${className}`}
      style={{
        opacity,
        filter: filterStyle,
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
};
