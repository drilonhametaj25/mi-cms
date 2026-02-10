'use client';

import { useRef, useEffect } from 'react';
import { usePrefersReducedMotion } from '@/lib/animations';

interface GrainOverlayProps {
  opacity?: number;
  animate?: boolean;
  blendMode?: 'overlay' | 'soft-light' | 'multiply' | 'screen' | 'normal';
  className?: string;
}

export function GrainOverlay({
  opacity = 0.05,
  animate = true,
  blendMode = 'overlay',
  className,
}: GrainOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Generate noise
    const generateNoise = () => {
      const imageData = ctx.createImageData(canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        const value = Math.random() * 255;
        data[i] = value; // R
        data[i + 1] = value; // G
        data[i + 2] = value; // B
        data[i + 3] = 255; // A
      }

      ctx.putImageData(imageData, 0, 0);
    };

    // Initial render
    generateNoise();

    // Animation loop (only if animate is true and no reduced motion)
    let frameId: number;
    if (animate && !reducedMotion) {
      let lastTime = 0;
      const fps = 24; // Limit FPS for performance
      const interval = 1000 / fps;

      const loop = (time: number) => {
        frameId = requestAnimationFrame(loop);

        if (time - lastTime < interval) return;
        lastTime = time;

        generateNoise();
      };

      frameId = requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [animate, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9998,
        opacity,
        mixBlendMode: blendMode,
      }}
      aria-hidden="true"
    />
  );
}

/**
 * Alternative SVG-based grain overlay (lighter on performance)
 */
export function GrainOverlaySVG({
  opacity = 0.05,
  blendMode = 'overlay',
  className,
}: Omit<GrainOverlayProps, 'animate'>) {
  return (
    <div
      className={className}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9998,
        opacity,
        mixBlendMode: blendMode,
      }}
      aria-hidden="true"
    >
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </div>
  );
}
