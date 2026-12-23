import { AnimatePresence, motion } from 'framer-motion';

interface GiftUnwrapProps {
  active: boolean;
  onComplete: () => void;
}

const SPARKS = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * Math.PI * 2;
  const dist = 120 + (i % 3) * 48;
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
 * Left and right crimson wrapping-paper panels peel open behind a gold ribbon & bow.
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
          transition={{ duration: 0.2 }}
        >
          {/* Left wrapping paper panel */}
          <motion.div
            className="gift-panel gift-panel--left"
            initial={{ x: '0%', rotateY: 0 }}
            animate={{ x: '-104%', rotateY: -12 }}
            transition={{
              duration: 0.85,
              delay: 0.42,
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
              duration: 0.85,
              delay: 0.42,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            <div className="gift-ribbon-h gift-ribbon-h--right" />
          </motion.div>

          {/* Center vertical gold ribbon pulls up & fades */}
          <motion.div
            className="gift-ribbon-v"
            initial={{ scaleY: 1, opacity: 1 }}
            animate={{ scaleY: 1.1, opacity: 0 }}
            transition={{ duration: 0.34, delay: 0.34, ease: [0.65, 0, 0.35, 1] }}
          />

          {/* Center gold bow pops open */}
          <motion.div
            className="gift-bow"
            initial={{ scale: 0.85, opacity: 1, rotate: 0 }}
            animate={{ scale: [0.85, 1.16, 0.25], opacity: [1, 1, 0], rotate: [0, -6, 12] }}
            transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="gift-bow__loop gift-bow__loop--l" />
            <span className="gift-bow__loop gift-bow__loop--r" />
            <span className="gift-bow__tail gift-bow__tail--l" />
            <span className="gift-bow__tail gift-bow__tail--r" />
            <span className="gift-bow__knot" />
          </motion.div>

          {/* Soft golden & white shimmer burst */}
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
                  duration: 0.72,
                  delay: 0.36,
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
