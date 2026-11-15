import { useEffect, useRef } from 'react';
import {
  createCrtRenderer,
  crtStyle,
  CRT_DEFAULTS,
  type CrtOptions,
} from './crtRenderer';
import type { CrtVariant } from './crtScreens';

export type { CrtVariant };
export type CrtBackgroundProps = Partial<CrtOptions> & { className?: string };

export function CrtBackground({ className = '', ...props }: CrtBackgroundProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const optionsRef = useRef({ ...CRT_DEFAULTS, ...props });
  optionsRef.current = { ...CRT_DEFAULTS, ...props };

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;

    let renderer: ReturnType<typeof createCrtRenderer> | null = null;
    try {
      renderer = createCrtRenderer(host, canvas, () => optionsRef.current);
    } catch (e) {
      console.error('Failed to initialize CRT renderer:', e);
      return undefined;
    }

    let frame = 0;
    let visible = true;

    const resize = () => {
      if (!renderer) return;
      renderer.resize();
      renderer.render(performance.now());
    };

    const tick = (now: number) => {
      if (renderer) {
        renderer.render(now);
      }
      frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    };

    const resizeObserver = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible && !frame) frame = requestAnimationFrame(tick);
      if (!visible && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });

    resizeObserver.observe(host);
    intersection.observe(host);
    resize();
    frame = requestAnimationFrame(tick);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      if (renderer) renderer.dispose();
    };
  }, []);

  const r = optionsRef.current;
  const currentVariant = (r.variant as CrtVariant) || 'terminal';
  const style = crtStyle(currentVariant);

  return (
    <div
      ref={hostRef}
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{
        background: style.background,
        opacity: r.opacity ?? 1,
        filter: `hue-rotate(${r.hue ?? 0}deg) saturate(${r.saturation ?? 1}) brightness(${r.brightness ?? 1})`,
      }}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
