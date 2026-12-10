import { useEffect, useRef } from 'react';

export interface BatchRevealOptions {
  /** CSS selector for items to batch animate within the container */
  selector: string;
  /** Y translation offset in px (default: 50) */
  y?: number;
  /** Duration in seconds (default: 0.8) */
  duration?: number;
  /** Stagger delay between batch items (default: 0.08) */
  stagger?: number;
  /** GSAP-compatible easing label (kept for API compatibility) */
  ease?: string;
  /** Viewport trigger start point (default: 'top 85%') */
  start?: string;
}

function startToRootMargin(start: string): string {
  const match = start.match(/top\s+(\d+)%/i);
  if (!match) return '0px 0px -15% 0px';
  const pct = Math.max(0, Math.min(100, Number(match[1])));
  const bottomMargin = pct - 100;
  return `0px 0px ${bottomMargin}% 0px`;
}

export function useBatchReveal<T extends HTMLElement = HTMLDivElement>({
  selector,
  y = 50,
  duration = 0.8,
  stagger = 0.08,
  start = 'top 85%',
}: BatchRevealOptions) {
  const containerRef = useRef<T>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const items = Array.from(container.querySelectorAll<HTMLElement>(selector));
    if (items.length === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      for (const item of items) {
        item.style.opacity = '1';
        item.style.transform = 'translate3d(0, 0, 0)';
      }
      return;
    }

    for (const item of items) {
      item.style.opacity = '0';
      item.style.transform = `translate3d(0, ${y}px, 0)`;
    }

    const revealed = new WeakSet<Element>();
    const cleanups: (() => void)[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter((entry) => entry.isIntersecting && !revealed.has(entry.target));
        if (entering.length === 0) return;

        entering.forEach((entry, idx) => {
          const el = entry.target as HTMLElement;
          revealed.add(el);
          observer.unobserve(el);

          const delaySec = idx * stagger;
          el.style.willChange = 'transform, opacity';
          el.style.transition = `transform ${duration}s cubic-bezier(0.215, 0.61, 0.355, 1) ${delaySec}s, opacity ${duration}s cubic-bezier(0.215, 0.61, 0.355, 1) ${delaySec}s`;

          const onEnd = () => {
            el.style.willChange = 'auto';
            el.removeEventListener('transitionend', onEnd);
          };
          el.addEventListener('transitionend', onEnd);
          cleanups.push(() => el.removeEventListener('transitionend', onEnd));

          window.requestAnimationFrame(() => {
            el.style.opacity = '1';
            el.style.transform = 'translate3d(0, 0, 0)';
          });
        });
      },
      { rootMargin: startToRootMargin(start), threshold: 0.01 }
    );

    for (const item of items) {
      observer.observe(item);
    }

    return () => {
      observer.disconnect();
      for (const fn of cleanups) fn();
    };
  }, [selector, y, duration, stagger, start]);

  return containerRef;
}
