import { useEffect, useState, type RefObject } from 'react';

export interface UseIsInViewOptions {
  rootMargin?: string;
  threshold?: number | number[];
  initialInView?: boolean;
}

/**
 * Tracks whether a referenced element is near or inside the viewport so
 * off-screen intervals and CSS animations can pause cleanly.
 */
export function useIsInView(
  ref: RefObject<Element | null>,
  { rootMargin = '0px', threshold = 0, initialInView = false }: UseIsInViewOptions = {}
): boolean {
  const [isInView, setIsInView] = useState(initialInView);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, threshold]);

  return isInView;
}
