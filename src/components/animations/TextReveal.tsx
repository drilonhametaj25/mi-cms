'use client';

import { useRef, useEffect, useState } from 'react';
import { useGSAP, usePrefersReducedMotion, gsap } from '@/lib/animations';

interface TextRevealProps {
  children: string;
  splitBy?: 'words' | 'chars' | 'lines';
  stagger?: number;
  duration?: number;
  delay?: number;
  className?: string;
  once?: boolean;
  as?: 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'span' | 'div';
}

export function TextReveal({
  children,
  splitBy = 'words',
  stagger,
  duration = 0.6,
  delay = 0,
  className,
  once = true,
  as: Component = 'div',
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [html, setHtml] = useState<string>('');

  // Split text into spans
  useEffect(() => {
    if (reducedMotion) {
      setHtml(children);
      return;
    }

    let parts: string[];
    if (splitBy === 'lines') {
      parts = children.split('\n');
    } else if (splitBy === 'chars') {
      parts = children.split('');
    } else {
      parts = children.split(/\s+/);
    }

    const wrappedHtml = parts
      .map((part, i) => {
        // Add space after words (except last)
        const content = splitBy === 'words' && i < parts.length - 1 ? `${part} ` : part;
        // Preserve whitespace for chars
        const displayContent = part === ' ' ? '&nbsp;' : content;
        return `<span class="inline-block overflow-hidden"><span class="inline-block text-reveal-char" style="transform: translateY(100%); opacity: 0;">${displayContent}</span></span>`;
      })
      .join('');

    setHtml(wrappedHtml);
  }, [children, splitBy, reducedMotion]);

  useGSAP(
    () => {
      if (!ref.current || reducedMotion || !html) return;

      const chars = ref.current.querySelectorAll('.text-reveal-char');
      if (!chars.length) return;

      const defaultStagger = splitBy === 'chars' ? 0.02 : splitBy === 'lines' ? 0.15 : 0.05;

      gsap.to(chars, {
        y: '0%',
        opacity: 1,
        duration,
        stagger: stagger ?? defaultStagger,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          once,
        },
      });
    },
    { scope: ref, dependencies: [html, splitBy, stagger, duration, delay, once, reducedMotion] },
  );

  return (
    <Component
      ref={ref as React.RefObject<HTMLDivElement>}
      className={className}
      dangerouslySetInnerHTML={{ __html: html || children }}
    />
  );
}
