import { AnimatePresence, motion } from 'framer-motion';

interface GiftUnwrapProps {
  active: boolean;
  onComplete: () => void;
}

const SPARKS = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * Math.PI * 2;
  const dist = 128 + (i % 3) * 52;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    size: 5 + (i % 3) * 3,
    gold: i % 2 === 0,
  };
});

/**
 * Full-screen festive gift-wrap reveal played when switching into Christmas mode.
 * Reveals a clean animated "Christmas Theme" title as the crimson/gold panels peel open.
 */
export function GiftUnwrap({ active, onComplete }: GiftUnwrapProps) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="gift-unwrap"
          className="gift-unwrap"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Left wrapping paper panel */}
          <motion.div
            className="gift-panel gift-panel--left"
            initial={{ x: '0%', rotateY: 0 }}
            animate={{ x: '-104%', rotateY: -12 }}
            transition={{
              duration: 0.9,
              delay: 0.58,
              ease: [0.76, 0, 0.24, 1],
            }}
            onAnimationComplete={onComplete}
          >
            <div className="gift-ribbon-h gift-ribbon-h--left" />
          </motion.div>

          {/* Right wrapping paper panel */}
          <motion.div
            className="gift-panel gift-panel--right"
            initial={{ x: '0%', rotateY: 0 }}
            animate={{ x: '104%', rotateY: 12 }}
            transition={{
              duration: 0.9,
              delay: 0.58,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            <div className="gift-ribbon-h gift-ribbon-h--right" />
          </motion.div>

          {/* Center vertical gold ribbon pulls away */}
          <motion.div
            className="gift-ribbon-v"
            initial={{ scaleY: 1, opacity: 1 }}
            animate={{ scaleY: 1.08, opacity: 0 }}
            transition={{ duration: 0.36, delay: 0.42, ease: [0.65, 0, 0.35, 1] }}
          />

          {/* Center gold bow pops open */}
          <motion.div
            className="gift-bow"
            initial={{ scale: 0.85, opacity: 1, rotate: 0 }}
            animate={{ scale: [0.85, 1.15, 0.2], opacity: [1, 1, 0], rotate: [0, -6, 12] }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="gift-bow__loop gift-bow__loop--l" />
            <span className="gift-bow__loop gift-bow__loop--r" />
            <span className="gift-bow__tail gift-bow__tail--l" />
            <span className="gift-bow__tail gift-bow__tail--r" />
            <span className="gift-bow__knot" />
          </motion.div>

          {/* Clean animated "Christmas Theme" title emerging as the gift opens */}
          <motion.div
            className="gift-title-wrap"
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.88, 1, 1.04, 1.08],
              y: [12, 0, 0, -10],
            }}
            transition={{
              duration: 1.25,
              times: [0, 0.22, 0.72, 1],
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="gift-title">Christmas Theme</span>
          </motion.div>

          {/* Soft gold & snow shimmer burst */}
          <div className="gift-sparks">
            {SPARKS.map((s) => (
              <motion.span
                key={s.id}
                className={`gift-spark ${s.gold ? 'gift-spark--gold' : ''}`}
                style={{ width: s.size, height: s.size }}
                initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                animate={{
                  x: s.x,
                  y: s.y,
                  scale: [0, 1.2, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 0.75,
                  delay: 0.4,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
