import { useEffect, useRef, type ReactNode } from 'react';

export interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
  ease?: string;
  start?: string;
}

function startToRootMargin(start: string): string {
  const match = start.match(/top\s+(\d+)%/i);
  if (!match) return '0px 0px -15% 0px';
  const pct = Math.max(0, Math.min(100, Number(match[1])));
  return `0px 0px ${pct - 100}% 0px`;
}

export default function ScrollReveal({
  children,
  delay = 0,
  y = 50,
  duration = 0.8,
  className,
  start = 'top 85%',
}: ScrollRevealProps) {
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      el.style.opacity = '1';
      el.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    el.style.opacity = '0';
    el.style.transform = `translate3d(0, ${y}px, 0)`;

    const onEnd = () => {
      el.style.willChange = 'auto';
      el.removeEventListener('transitionend', onEnd);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        el.style.willChange = 'transform, opacity';
        el.style.transition = `transform ${duration}s cubic-bezier(0.215, 0.61, 0.355, 1) ${delay}s, opacity ${duration}s cubic-bezier(0.215, 0.61, 0.355, 1) ${delay}s`;
        el.addEventListener('transitionend', onEnd);

        window.requestAnimationFrame(() => {
          el.style.opacity = '1';
          el.style.transform = 'translate3d(0, 0, 0)';
        });
      },
      { rootMargin: startToRootMargin(start), threshold: 0.01 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      el.removeEventListener('transitionend', onEnd);
    };
  }, [delay, y, duration, start]);

  return (
    <div ref={elRef} className={className}>
      {children}
    </div>
  );
}
