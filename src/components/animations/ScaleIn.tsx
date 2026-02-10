'use client';

import { useRef } from 'react';
import { useGSAP, usePrefersReducedMotion, gsap } from '@/lib/animations';

interface ScaleInProps {
  children: React.ReactNode;
  from?: number;
  duration?: number;
  delay?: number;
  className?: string;
  once?: boolean;
  as?: React.ElementType;
}

export function ScaleIn({
  children,
  from = 0.85,
  duration = 0.8,
  delay = 0,
  className,
  once = true,
  as: Component = 'div',
}: ScaleInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;

      gsap.fromTo(
        ref.current,
        {
          opacity: 0,
          scale: from,
        },
        {
          opacity: 1,
          scale: 1,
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
    { scope: ref, dependencies: [from, duration, delay, once, reducedMotion] },
  );

  return (
    <Component
      ref={ref}
      className={className}
      style={{
        opacity: reducedMotion ? 1 : 0,
        transform: reducedMotion ? 'none' : `scale(${from})`,
      }}
    >
      {children}
    </Component>
  );
}
