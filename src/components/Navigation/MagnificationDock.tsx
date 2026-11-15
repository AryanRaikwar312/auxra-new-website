/**
 * MagnificationDock Component
 * Adapted for auxra Digital Agency System
 * Premium macOS-inspired dock with fluid magnification effects, spring physics, and tooltips.
 * Refactored for ZERO layout shifts, fixed-slot positioning, and cosine-interpolated GPU scale.
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  motion,
  MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
  type SpringOptions,
  AnimatePresence,
} from 'framer-motion';

export type DockItemData = {
  id?: string;
  icon: React.ReactNode;
  label: React.ReactNode;
  onClick: () => void;
  isActive?: boolean;
  className?: string;
  badge?: React.ReactNode;
};

export type DockProps = {
  items: DockItemData[];
  className?: string;
  distance?: number;
  panelHeight?: number;
  baseItemSize?: number;
  dockHeight?: number;
  magnification?: number;
  spring?: SpringOptions;
};

// Compatibility exports
export type DockLabelProps = {
  className?: string;
  children: React.ReactNode;
  isHovered?: MotionValue<number>;
};

export function DockLabel({ children, className = '' }: DockLabelProps) {
  return <span className={className}>{children}</span>;
}

export type DockIconProps = {
  className?: string;
  children: React.ReactNode;
  isHovered?: MotionValue<number>;
};

export function DockIcon({ children, className = '' }: DockIconProps) {
  return <div className={`flex items-center justify-center pointer-events-none ${className}`}>{children}</div>;
}

type DockItemProps = {
  item: DockItemData;
  mouseX: MotionValue<number>;
  spring: SpringOptions;
  distance: number;
  baseItemSize: number;
  maxScale: number;
};

function DockItem({
  item,
  mouseX,
  spring,
  distance,
  baseItemSize,
  maxScale,
}: DockItemProps) {
  const slotRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<number>(0);
  const [isHovered, setIsHovered] = useState(false);

  // Recalculate stable center position in viewport client coordinates
  const updateCenter = useCallback(() => {
    if (slotRef.current) {
      const rect = slotRef.current.getBoundingClientRect();
      centerRef.current = rect.left + rect.width / 2;
    }
  }, []);

  useEffect(() => {
    updateCenter();
    window.addEventListener('resize', updateCenter);
    window.addEventListener('scroll', updateCenter, { passive: true });
    return () => {
      window.removeEventListener('resize', updateCenter);
      window.removeEventListener('scroll', updateCenter);
    };
  }, [updateCenter]);

  // Smooth cosine-based interpolation between 1 and maxScale based on clientX distance
  const targetScale = useTransform(mouseX, (x) => {
    if (x === Infinity || !centerRef.current) return 1;
    const dist = Math.abs(x - centerRef.current);
    if (dist >= distance) return 1;
    // Cosine ease-in-out curve: 0 at distance -> 1 at center (zero abrupt slope)
    const factor = 0.5 * (1 + Math.cos((Math.PI * dist) / distance));
    return 1 + factor * (maxScale - 1);
  });

  const scale = useSpring(targetScale, spring);

  return (
    <div
      ref={slotRef}
      className="relative flex items-center justify-center shrink-0"
      style={{ width: baseItemSize, height: baseItemSize }}
      onMouseEnter={() => {
        updateCenter();
        setIsHovered(true);
      }}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Tooltip positioned consistently above the stable slot */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.95 }}
            animate={{ opacity: 1, y: -10, scale: 1 }}
            exit={{ opacity: 0, y: 2, scale: 0.95 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border-2 border-ink bg-ink px-2.5 py-1 text-xs font-mono font-bold tracking-wider text-acid shadow-brutal-sm pointer-events-none z-50"
            role="tooltip"
          >
            {item.label}
          </motion.div>
        )}
      </AnimatePresence>

      {/* GPU Scaled Icon Card — zero layout shift on siblings */}
      <motion.div
        style={{
          width: baseItemSize,
          height: baseItemSize,
          scale,
          transformOrigin: '50% 50%',
          willChange: 'transform',
        }}
        onClick={item.onClick}
        className={`relative inline-flex items-center justify-center rounded-xl border-2 border-ink shadow-brutal-sm hover:shadow-none transition-colors cursor-pointer select-none focus:outline-none ${
          isHovered ? 'z-30' : 'z-10'
        } ${
          item.isActive
            ? 'bg-acid text-ink'
            : 'bg-white text-ink hover:bg-[#FAF7EE]'
        } ${item.className ?? ''}`}
        tabIndex={0}
        role="button"
        aria-label={typeof item.label === 'string' ? item.label : undefined}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            item.onClick();
          }
        }}
      >
        <div className="flex items-center justify-center pointer-events-none">
          {item.icon}
        </div>

        {/* macOS Active App Indicator Pip */}
        {item.isActive && (
          <span className="absolute -bottom-1.5 w-1.5 h-1.5 rounded-full bg-[#2627c0] border border-ink shadow-sm pointer-events-none" />
        )}
      </motion.div>
    </div>
  );
}

export function MagnificationDock({
  items,
  className = '',
  spring = { mass: 0.18, stiffness: 170, damping: 24 },
  magnification = 58,
  distance = 140,
  panelHeight = 50,
  baseItemSize = 40,
}: DockProps) {
  const mouseX = useMotionValue(Infinity);
  const dockRef = useRef<HTMLDivElement>(null);
  const maxScale = Math.max(1, magnification / baseItemSize);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    mouseX.set(e.clientX);
  };

  const handleMouseLeave = () => {
    mouseX.set(Infinity);
  };

  return (
    <div
      ref={dockRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`flex items-center justify-center overflow-visible pointer-events-auto ${className}`}
      style={{ height: panelHeight }}
      role="toolbar"
      aria-label="Application dock"
    >
      <div className="flex items-center gap-2 overflow-visible">
        {items.map((item, index) => (
          <DockItem
            key={item.id ?? index}
            item={item}
            mouseX={mouseX}
            spring={spring}
            distance={distance}
            baseItemSize={baseItemSize}
            maxScale={maxScale}
          />
        ))}
      </div>
    </div>
  );
}

export default MagnificationDock;
