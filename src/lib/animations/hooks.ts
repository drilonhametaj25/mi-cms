'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useGSAP as useGSAPReact } from '@gsap/react';
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap-config';
import { animationPresets, type PresetAnimation } from './presets';
import type { AnimationPreset } from '@/types/shared/animations';

// Re-export the official GSAP React hook
export { useGSAPReact as useGSAP };

/**
 * Hook to detect prefers-reduced-motion
 */
export function usePrefersReducedMotion(): boolean {
  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion());

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return reducedMotion;
}

/**
 * Hook for scroll-triggered animations
 */
export function useScrollTrigger<T extends HTMLElement = HTMLDivElement>(
  preset: AnimationPreset | PresetAnimation,
  options?: {
    start?: string;
    end?: string;
    scrub?: boolean | number;
    pin?: boolean;
    markers?: boolean;
    onEnter?: () => void;
    onLeave?: () => void;
    onEnterBack?: () => void;
    onLeaveBack?: () => void;
  },
) {
  const ref = useRef<T>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAPReact(
    () => {
      if (!ref.current || reducedMotion) return;

      const animation = typeof preset === 'string' ? animationPresets[preset] : preset;

      gsap.fromTo(ref.current, animation.from, {
        ...animation.to,
        scrollTrigger: {
          trigger: ref.current,
          start: options?.start ?? 'top 85%',
          end: options?.end ?? 'bottom 15%',
          scrub: options?.scrub ?? false,
          pin: options?.pin ?? false,
          markers: options?.markers ?? false,
          onEnter: options?.onEnter,
          onLeave: options?.onLeave,
          onEnterBack: options?.onEnterBack,
          onLeaveBack: options?.onLeaveBack,
          ...animation.scrollTrigger,
        },
      });
    },
    { scope: ref, dependencies: [preset, reducedMotion] },
  );

  return ref;
}

/**
 * Hook for parallax effect
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(
  speed: number = 0.5,
  options?: {
    direction?: 'vertical' | 'horizontal';
    start?: string;
    end?: string;
  },
) {
  const ref = useRef<T>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAPReact(
    () => {
      if (!ref.current || reducedMotion) return;

      const distance = speed * 100;
      const isHorizontal = options?.direction === 'horizontal';

      gsap.fromTo(
        ref.current,
        { [isHorizontal ? 'x' : 'y']: -distance / 2 },
        {
          [isHorizontal ? 'x' : 'y']: distance / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: options?.start ?? 'top bottom',
            end: options?.end ?? 'bottom top',
            scrub: true,
          },
        },
      );
    },
    { scope: ref, dependencies: [speed, options?.direction, reducedMotion] },
  );

  return ref;
}

/**
 * Hook for text reveal animation (split by words or characters)
 */
export function useTextReveal<T extends HTMLElement = HTMLDivElement>(options?: {
  splitBy?: 'words' | 'chars';
  stagger?: number;
  duration?: number;
  delay?: number;
  trigger?: 'scroll' | 'load';
}) {
  const ref = useRef<T>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAPReact(
    () => {
      if (!ref.current || reducedMotion) return;

      const element = ref.current;
      const text = element.textContent || '';
      const splitBy = options?.splitBy ?? 'words';

      // Split text into spans
      const parts = splitBy === 'words' ? text.split(/\s+/) : text.split('');

      element.innerHTML = parts
        .map((part, i) => {
          const content = splitBy === 'words' && i < parts.length - 1 ? `${part} ` : part;
          return `<span class="inline-block overflow-hidden"><span class="inline-block">${content}</span></span>`;
        })
        .join('');

      const innerSpans = element.querySelectorAll('span > span');

      const animation = {
        y: '100%',
        opacity: 0,
      };

      const scrollTriggerConfig =
        options?.trigger !== 'load'
          ? {
              scrollTrigger: {
                trigger: element,
                start: 'top 85%',
              },
            }
          : {};

      gsap.fromTo(
        innerSpans,
        animation,
        {
          y: '0%',
          opacity: 1,
          duration: options?.duration ?? 0.6,
          stagger: options?.stagger ?? (splitBy === 'chars' ? 0.02 : 0.05),
          delay: options?.delay ?? 0,
          ease: 'power3.out',
          ...scrollTriggerConfig,
        },
      );
    },
    { scope: ref, dependencies: [options?.splitBy, options?.trigger, reducedMotion] },
  );

  return ref;
}

/**
 * Hook for staggered children animation
 */
export function useStaggerChildren<T extends HTMLElement = HTMLDivElement>(options?: {
  preset?: AnimationPreset;
  stagger?: number;
  delay?: number;
  childSelector?: string;
}) {
  const ref = useRef<T>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAPReact(
    () => {
      if (!ref.current || reducedMotion) return;

      const preset = options?.preset ?? 'fadeInUp';
      const animation = animationPresets[preset];
      const children = options?.childSelector
        ? ref.current.querySelectorAll(options.childSelector)
        : ref.current.children;

      gsap.fromTo(children, animation.from, {
        ...animation.to,
        stagger: options?.stagger ?? 0.1,
        delay: options?.delay ?? 0,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
        },
      });
    },
    { scope: ref, dependencies: [options?.preset, options?.stagger, reducedMotion] },
  );

  return ref;
}

/**
 * Hook for hover animations
 */
export function useHoverAnimation<T extends HTMLElement = HTMLDivElement>(
  onEnter: gsap.TweenVars,
  onLeave?: gsap.TweenVars,
) {
  const ref = useRef<T>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!ref.current || reducedMotion) return;

    const element = ref.current;
    const leaveAnimation = onLeave ?? { ...onEnter };

    // Reset to initial state for leave
    Object.keys(leaveAnimation).forEach((key) => {
      if (typeof leaveAnimation[key] === 'number') {
        leaveAnimation[key] = 0;
      }
    });

    const handleEnter = () => gsap.to(element, { ...onEnter, duration: 0.3 });
    const handleLeave = () => gsap.to(element, { ...leaveAnimation, duration: 0.3 });

    element.addEventListener('mouseenter', handleEnter);
    element.addEventListener('mouseleave', handleLeave);

    return () => {
      element.removeEventListener('mouseenter', handleEnter);
      element.removeEventListener('mouseleave', handleLeave);
    };
  }, [onEnter, onLeave, reducedMotion]);

  return ref;
}

/**
 * Hook for magnetic effect (element follows cursor)
 */
export function useMagnetic<T extends HTMLElement = HTMLDivElement>(strength: number = 0.3) {
  const ref = useRef<T>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!ref.current || reducedMotion) return;

    const element = ref.current;

    const handleMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distanceX = (e.clientX - centerX) * strength;
      const distanceY = (e.clientY - centerY) * strength;

      gsap.to(element, {
        x: distanceX,
        y: distanceY,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const handleLeave = () => {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)',
      });
    };

    element.addEventListener('mousemove', handleMove);
    element.addEventListener('mouseleave', handleLeave);

    return () => {
      element.removeEventListener('mousemove', handleMove);
      element.removeEventListener('mouseleave', handleLeave);
    };
  }, [strength, reducedMotion]);

  return ref;
}

/**
 * Hook to animate on element entering viewport (once)
 */
export function useAnimateOnView<T extends HTMLElement = HTMLDivElement>(
  preset: AnimationPreset = 'fadeInUp',
  options?: {
    delay?: number;
    duration?: number;
    once?: boolean;
  },
) {
  const ref = useRef<T>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAPReact(
    () => {
      if (!ref.current || reducedMotion) return;

      const animation = animationPresets[preset];

      gsap.fromTo(ref.current, animation.from, {
        ...animation.to,
        duration: options?.duration ?? animation.to.duration,
        delay: options?.delay ?? 0,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          once: options?.once ?? true,
        },
      });
    },
    { scope: ref, dependencies: [preset, reducedMotion] },
  );

  return ref;
}
