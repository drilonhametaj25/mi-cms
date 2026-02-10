'use client';

import { useRef } from 'react';
import { useGSAP, usePrefersReducedMotion, gsap, ScrollTrigger } from '@/lib/animations';
import type { AnimationDirection } from '@/types/shared/animations';

interface FadeInProps {
  children: React.ReactNode;
  direction?: AnimationDirection;
  duration?: number;
  delay?: number;
  distance?: number;
  className?: string;
  once?: boolean;
  as?: React.ElementType;
}

const directionMap: Record<AnimationDirection, { x?: number; y?: number }> = {
  up: { y: 60 },
  down: { y: -60 },
  left: { x: -60 },
  right: { x: 60 },
  none: {},
};

export function FadeIn({
  children,
  direction = 'up',
  duration = 0.8,
  delay = 0,
  distance,
  className,
  once = true,
  as: Component = 'div',
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;

      const directionValues = { ...directionMap[direction] };

      // Apply custom distance if provided
      if (distance !== undefined) {
        if ('y' in directionValues) directionValues.y = direction === 'up' ? distance : -distance;
        if ('x' in directionValues) directionValues.x = direction === 'left' ? -distance : distance;
      }

      gsap.fromTo(
        ref.current,
        {
          opacity: 0,
          ...directionValues,
        },
        {
          opacity: 1,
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
    { scope: ref, dependencies: [direction, duration, delay, distance, once, reducedMotion] },
  );

  return (
    <Component ref={ref} className={className} style={{ opacity: reducedMotion ? 1 : 0 }}>
      {children}
    </Component>
  );
}
