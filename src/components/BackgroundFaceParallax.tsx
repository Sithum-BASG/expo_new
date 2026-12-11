import { useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

const LOGO_SRC = '/ExpoLogo.webp';
const LOGO_FALLBACK = '/ExpoLogo.png';

export default function BackgroundFaceParallax() {
  const { scrollYProgress } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  // Skip compositing/painting when watermark has faded completely (0% or >= 45%)
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next = latest > 0 && latest < 0.45;
    setIsVisible((prev) => (prev !== next ? next : prev));
  });

  // Drift downward through the page
  const y = useTransform(scrollYProgress, [0, 1], ['-2vh', '45vh']);

  // Visibility watermark - fades out completely before lower sections & footer
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.08, 0.25, 0.45, 0.6],
    [0, 0.14, 0.10, 0, 0]
  );

  // Subtle organic scaling
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.05, 0.98]);

  return (
    <div
      aria-hidden="true"
      style={{ visibility: isVisible ? 'visible' : 'hidden' }}
      className="fixed inset-0 pointer-events-none z-[1] overflow-hidden flex items-center justify-center"
    >
      <motion.div
        style={{ y, opacity, scale }}
        className="w-[280px] sm:w-[380px] md:w-[500px] lg:w-[640px] xl:w-[740px] max-w-[85vw] transform-gpu"
      >
        <img
          src={LOGO_SRC}
          alt="Exposition Ambient Background"
          width={359}
          height={81}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            const target = e.currentTarget;
            if (!target.dataset.fallbackApplied) {
              target.dataset.fallbackApplied = '1';
              target.src = LOGO_FALLBACK;
            }
          }}
          className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_0_30px_rgba(184,137,79,0.2)]"
          draggable={false}
        />
      </motion.div>
    </div>
  );
}


