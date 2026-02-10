'use client';

import { SmoothScroll } from './SmoothScroll';

interface AnimationProviderProps {
  children: React.ReactNode;
  enableSmoothScroll?: boolean;
}

/**
 * Animation provider that wraps the app with smooth scrolling
 * Can be extended to include other animation-related providers
 */
export function AnimationProvider({
  children,
  enableSmoothScroll = true,
}: AnimationProviderProps) {
  if (!enableSmoothScroll) {
    return <>{children}</>;
  }

  return <SmoothScroll>{children}</SmoothScroll>;
}
