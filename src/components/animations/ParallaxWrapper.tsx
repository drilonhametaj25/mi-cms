'use client';

import { useRef } from 'react';
import { useGSAP, usePrefersReducedMotion, gsap } from '@/lib/animations';

interface ParallaxWrapperProps {
  children: React.ReactNode;
  speed?: number; // 0.1 to 1, where 0.5 is default
  direction?: 'vertical' | 'horizontal';
  className?: string;
  as?: React.ElementType;
}

export function ParallaxWrapper({
  children,
  speed = 0.5,
  direction = 'vertical',
  className,
  as: Component = 'div',
}: ParallaxWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;

      // Calculate distance based on speed (0-100 range)
      const distance = speed * 100;
      const isHorizontal = direction === 'horizontal';
      const property = isHorizontal ? 'x' : 'y';

      gsap.fromTo(
        ref.current,
        { [property]: -distance / 2 },
        {
          [property]: distance / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    },
    { scope: ref, dependencies: [speed, direction, reducedMotion] },
  );

  return (
    <Component ref={ref} className={className}>
      {children}
    </Component>
  );
}
