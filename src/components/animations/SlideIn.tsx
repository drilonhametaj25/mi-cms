'use client';

import { useRef } from 'react';
import { useGSAP, usePrefersReducedMotion, gsap } from '@/lib/animations';
import type { AnimationDirection } from '@/types/shared/animations';

interface SlideInProps {
  children: React.ReactNode;
  direction?: Exclude<AnimationDirection, 'none'>;
  duration?: number;
  delay?: number;
  className?: string;
  once?: boolean;
  as?: React.ElementType;
}

const clipPathMap: Record<Exclude<AnimationDirection, 'none'>, string> = {
  up: 'inset(100% 0 0 0)',
  down: 'inset(0 0 100% 0)',
  left: 'inset(0 100% 0 0)',
  right: 'inset(0 0 0 100%)',
};

const transformMap: Record<Exclude<AnimationDirection, 'none'>, { x?: number; y?: number }> = {
  up: { y: 100 },
  down: { y: -100 },
  left: { x: -100 },
  right: { x: 100 },
};

export function SlideIn({
  children,
  direction = 'up',
  duration = 1,
  delay = 0,
  className,
  once = true,
  as: Component = 'div',
}: SlideInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;

      gsap.fromTo(
        ref.current,
        {
          clipPath: clipPathMap[direction],
          ...transformMap[direction],
        },
        {
          clipPath: 'inset(0% 0 0 0)',
          x: 0,
          y: 0,
          duration,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 85%',
            once,
          },
        },
      );
    },
    { scope: ref, dependencies: [direction, duration, delay, once, reducedMotion] },
  );

  return (
    <Component
      ref={ref}
      className={className}
      style={{
        clipPath: reducedMotion ? 'none' : clipPathMap[direction],
      }}
    >
      {children}
    </Component>
  );
}
