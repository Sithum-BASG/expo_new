import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Calendar, X } from 'lucide-react';
import { CAREER_FAIR_NOTICE_EVENT } from '@/data/links';

const AUTO_DISMISS_MS = 4000;

/**
 * Compact dark-and-gold toast notification shown when clicking any
 * Career Fair registration button before the December 14 launch.
 */
export default function CareerFairModal() {
  const [noticeKey, setNoticeKey] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setNoticeKey((k) => k + 1);
    };
    window.addEventListener(CAREER_FAIR_NOTICE_EVENT, handleOpen);
    return () => window.removeEventListener(CAREER_FAIR_NOTICE_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => setIsOpen(false), AUTO_DISMISS_MS);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, noticeKey]);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed top-4 sm:top-6 inset-x-0 z-[200] flex justify-center px-4"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key={noticeKey}
            role="status"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-2xl border border-[#E8C896]/40 bg-[#121212]/95 px-4 py-3 backdrop-blur-xl shadow-[0_18px_45px_rgba(0,0,0,0.85),0_0_28px_rgba(184,137,79,0.2)]"
          >
            <div className="flex items-center gap-3">
              {/* Gold Icon Pill */}
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[#E8C896]/35 bg-[#B8894F]/15 text-[#E8C896]">
                <Calendar className="size-4" />
              </div>

              {/* Concise Notification Text */}
              <div className="min-w-0 flex-1 text-left">
                <p className="text-xs sm:text-sm font-bold text-white leading-tight">
                  Career Fair Registration
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#E8C896]">
                  Will open on December 14
                </p>
              </div>

              {/* Dismiss Button */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Dismiss notification"
                className="flex size-7 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            </div>

            {/* Subtle Auto-Dismiss Progress Bar */}
            {!shouldReduceMotion && (
              <motion.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: AUTO_DISMISS_MS / 1000, ease: 'linear' }}
                className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#B8894F] via-[#F5E6C8] to-[#E8C896]"
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
