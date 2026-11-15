import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable custom cursor on non-touch desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    setIsVisible(true);

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let animId: number;
    let isRunning = false;

    const render = () => {
      const dx = mouseX - currentX;
      const dy = mouseY - currentY;

      // Stop loop when converged within subpixel threshold to save idle CPU/GPU
      if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
        currentX = mouseX;
        currentY = mouseY;
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
        }
        isRunning = false;
        return;
      }

      // Smooth lerp interpolation for buttery fluid tracking
      currentX += dx * 0.22;
      currentY += dy * 0.22;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }

      animId = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (!isRunning) {
        isRunning = true;
        animId = requestAnimationFrame(render);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      startLoop();
    };

    let prevHovered = false;
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hovered = Boolean(
        target &&
          (target.tagName === 'BUTTON' ||
            target.tagName === 'A' ||
            target.closest('button') ||
            target.closest('a') ||
            target.getAttribute('role') === 'button')
      );

      if (hovered !== prevHovered) {
        prevHovered = hovered;
        setIsHovered(hovered);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 pointer-events-none z-[9999] rounded-full hidden md:block border-2 will-change-transform ${
        isHovered
          ? 'w-14 h-14 bg-[#2627c0]/15 border-[#2627c0]'
          : 'w-5 h-5 bg-transparent border-ink'
      }`}
      style={{
        transition: 'width 0.2s cubic-bezier(0.16, 1, 0.3, 1), height 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease, border-color 0.2s ease',
      }}
    />
  );
};
