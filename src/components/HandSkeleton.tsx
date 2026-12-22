import { motion, type Transition } from 'framer-motion';
import { HAND_CONNECTIONS, type Point } from '../lib/gestures';

const SIZE = 400;
const FINGERTIPS = new Set([4, 8, 12, 16, 20]);
const spring: Transition = { type: 'spring', stiffness: 130, damping: 18 };

interface HandSkeletonProps {
  landmarks: readonly Point[];
  label: string;
  className?: string;
}

/** Draws 21 hand landmarks the way the game overlays them on the webcam image. */
export function HandSkeleton({ landmarks, label, className }: HandSkeletonProps) {
  const at = (index: number): Point => {
    const [x, y] = landmarks[index] ?? [0, 0];
    return [x * SIZE, y * SIZE];
  };

  return (
    <svg viewBox="30 20 310 368" role="img" aria-label={label} className={className}>
      <g stroke="var(--accent)" strokeWidth={3} strokeLinecap="round">
        {HAND_CONNECTIONS.map(([from, to]) => {
          const [x1, y1] = at(from);
          const [x2, y2] = at(to);
          return <motion.line key={`${from}-${to}`} initial={false} animate={{ x1, y1, x2, y2 }} transition={spring} />;
        })}
      </g>
      {landmarks.map((_, index) => {
        const [cx, cy] = at(index);
        return (
          <motion.circle
            key={index}
            r={FINGERTIPS.has(index) ? 8 : 5.5}
            fill="var(--ink)"
            stroke="var(--surface)"
            strokeWidth={2.5}
            initial={false}
            animate={{ cx, cy }}
            transition={spring}
          />
        );
      })}
    </svg>
  );
}
