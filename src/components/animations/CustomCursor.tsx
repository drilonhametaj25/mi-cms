'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, usePrefersReducedMotion } from '@/lib/animations';

interface CustomCursorProps {
  size?: number;
  hoverSize?: number;
  color?: string;
  hoverColor?: string;
  mixBlendMode?: 'difference' | 'exclusion' | 'normal' | 'multiply' | 'screen';
  className?: string;
}

export function CustomCursor({
  size = 20,
  hoverSize = 60,
  color = 'currentColor',
  hoverColor,
  mixBlendMode = 'difference',
  className,
}: CustomCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    // Check for touch device
    const checkTouch = () => {
      setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkTouch();

    if (isTouch || reducedMotion) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    // Position tracking
    const pos = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    // Smooth animation with lerp
    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor;
    };

    const animate = () => {
      pos.x = lerp(pos.x, mouse.x, 0.15);
      pos.y = lerp(pos.y, mouse.y, 0.15);

      gsap.set(cursor, {
        x: pos.x,
        y: pos.y,
      });
    };

    // Hover detection
    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.matches('a, button, [role="button"], input, textarea, select, [data-cursor-hover]')
      ) {
        setIsHovering(true);
      }
    };

    const handleMouseLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.matches('a, button, [role="button"], input, textarea, select, [data-cursor-hover]')
      ) {
        setIsHovering(false);
      }
    };

    // Hide default cursor
    document.body.style.cursor = 'none';

    // Event listeners
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseEnter);
    document.addEventListener('mouseout', handleMouseLeave);

    // Animation loop
    gsap.ticker.add(animate);

    return () => {
      document.body.style.cursor = '';
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseEnter);
      document.removeEventListener('mouseout', handleMouseLeave);
      gsap.ticker.remove(animate);
    };
  }, [isTouch, reducedMotion]);

  // Animate size on hover
  useEffect(() => {
    if (!cursorRef.current || isTouch || reducedMotion) return;

    gsap.to(cursorRef.current, {
      width: isHovering ? hoverSize : size,
      height: isHovering ? hoverSize : size,
      backgroundColor: isHovering && hoverColor ? hoverColor : color,
      duration: 0.3,
      ease: 'power2.out',
    });
  }, [isHovering, size, hoverSize, color, hoverColor, isTouch, reducedMotion]);

  // Don't render on touch devices or if reduced motion
  if (isTouch || reducedMotion) return null;

  return (
    <div
      ref={cursorRef}
      className={className}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: size,
        height: size,
        backgroundColor: color,
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9999,
        transform: 'translate(-50%, -50%)',
        mixBlendMode,
        willChange: 'transform',
      }}
      aria-hidden="true"
    />
  );
}
