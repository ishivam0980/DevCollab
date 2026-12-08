'use client';

import { useEffect, useState } from 'react';

/** Matches Tailwind `md` — below this the dashboard is treated as a small screen. */
export const DESKTOP_MIN_WIDTH = 768;

export function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= DESKTOP_MIN_WIDTH);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return isDesktop;
}
