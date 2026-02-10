'use client';

import { useRef } from 'react';
import { useGSAP, usePrefersReducedMotion, gsap, animationPresets } from '@/lib/animations';
import type { AnimationPreset } from '@/types/shared/animations';

interface StaggerChildrenProps {
  children: React.ReactNode;
  preset?: AnimationPreset;
  stagger?: number;
  delay?: number;
  childSelector?: string;
  className?: string;
  once?: boolean;
  as?: React.ElementType;
}

export function StaggerChildren({
  children,
  preset = 'fadeInUp',
  stagger = 0.1,
  delay = 0,
  childSelector,
  className,
  once = true,
  as: Component = 'div',
}: StaggerChildrenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;

      const animation = animationPresets[preset];
      const targets = childSelector
        ? ref.current.querySelectorAll(childSelector)
        : ref.current.children;

      if (!targets.length) return;

      // Set initial state
      gsap.set(targets, animation.from);

      gsap.to(targets, {
        ...animation.to,
        stagger,
        delay,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          once,
        },
      });
    },
    { scope: ref, dependencies: [preset, stagger, delay, childSelector, once, reducedMotion] },
  );

  return (
    <Component ref={ref} className={className}>
      {children}
    </Component>
  );
}
