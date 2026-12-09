import { Fragment, type CSSProperties, useEffect, useMemo, useRef } from 'react';

type AnimatedTextProps = {
  text: string;
  className?: string;
  style?: CSSProperties;
};

const UNREAD_COLOR = '#6B6B6B';
const READ_COLOR = '#FFFFFF';

/**
 * Reveals text one word at a time from dark gray to white as the paragraph
 * moves through the viewport (85% -> 35% of viewport height). Renders flat
 * word spans with a readable fallback color so text remains legible if JS fails.
 */
export default function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const lastRevealedCountRef = useRef<number>(-1);
  const words = useMemo(() => text.split(' '), [text]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === 'undefined') return;

    const total = words.length;
    const setRevealedCount = (count: number) => {
      const clamped = Math.max(0, Math.min(total, count));
      if (clamped === lastRevealedCountRef.current) return;
      const prev = lastRevealedCountRef.current;
      lastRevealedCountRef.current = clamped;

      if (prev === -1) {
        for (let i = 0; i < total; i++) {
          const span = wordRefs.current[i];
          if (span) span.style.color = i < clamped ? READ_COLOR : UNREAD_COLOR;
        }
        return;
      }

      const start = Math.min(prev, clamped);
      const end = Math.max(prev, clamped);
      for (let i = start; i < end; i++) {
        const span = wordRefs.current[i];
        if (span) span.style.color = i < clamped ? READ_COLOR : UNREAD_COLOR;
      }
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setRevealedCount(total);
      return;
    }

    let rafId: number | null = null;
    let isActive = false;

    const updateProgress = () => {
      rafId = null;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const startY = vh * 0.85;
      const endY = vh * 0.35;
      const span = Math.max(1, startY - endY);
      const progress = Math.max(0, Math.min(1, (startY - rect.top) / span));
      setRevealedCount(Math.round(progress * total));
    };

    const scheduleUpdate = () => {
      if (!isActive || rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isActive = entry.isIntersecting;
              if (isActive) {
                scheduleUpdate();
              } else if (entry.boundingClientRect.top < window.innerHeight * 0.35) {
                setRevealedCount(total);
              } else {
                setRevealedCount(0);
              }
            },
            { rootMargin: '120px 0px' }
          )
        : null;

    if (observer) {
      observer.observe(el);
    } else {
      isActive = true;
    }

    // Initialize unread/read state in the next frame after commit
    rafId = window.requestAnimationFrame(updateProgress);

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (observer) observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [words]);

  return (
    <p ref={containerRef} className={className} style={style}>
      {words.map((word, idx) => (
        <Fragment key={idx}>
          <span
            ref={(node) => {
              wordRefs.current[idx] = node;
            }}
            className="transition-colors duration-200 ease-out"
          >
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </p>
  );
}
