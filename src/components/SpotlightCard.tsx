import { type MouseEvent, type ReactNode, useState } from 'react';
import { motion, type MotionStyle } from 'framer-motion';

interface SpotlightCardProps {
  children: ReactNode;
  accent?: string;
  className?: string;
}

export function SpotlightCard({
  children,
  accent = '#22d3ee',
  className = '',
}: SpotlightCardProps) {
  const [state, setState] = useState({ rx: 0, ry: 0, x: 50, y: 50, active: false });

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setState({
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 8,
      x: Math.round(px * 100),
      y: Math.round(py * 100),
      active: true,
    });
  };

  const handleLeave = () => {
    setState({ rx: 0, ry: 0, x: 50, y: 50, active: false });
  };

  const style = {
    '--spot-accent': accent,
    '--spot-x': `${state.x}%`,
    '--spot-y': `${state.y}%`,
    transformPerspective: 1000,
  } as MotionStyle;

  return (
    <motion.div
      className={`spotlight-card ${state.active ? 'spotlight-card--active' : ''} ${className}`}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ rotateX: state.rx, rotateY: state.ry }}
      transition={{
        rotateX: { type: 'spring', stiffness: 300, damping: 26 },
        rotateY: { type: 'spring', stiffness: 300, damping: 26 },
      }}
    >
      <div className="spotlight-card__glow" aria-hidden="true" />
      <div className="spotlight-card__content">{children}</div>
    </motion.div>
  );
}
