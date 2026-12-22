import { useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { classifyGesture, SAMPLE_HANDS } from '../lib/gestures';
import { usePreferences } from '../preferences/context';
import { HandSkeleton } from './HandSkeleton';

const LAST = SAMPLE_HANDS.length - 1;

export function GesturePanel() {
  const { ui } = usePreferences();
  const reducedMotion = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [touched, setTouched] = useState(false);

  // Shows each gesture once, then rests on the last one.
  useEffect(() => {
    if (reducedMotion || touched || selected === LAST) return;
    const timer = setTimeout(() => setSelected(selected + 1), 1600);
    return () => clearTimeout(timer);
  }, [reducedMotion, selected, touched]);

  const hand = SAMPLE_HANDS[selected] ?? SAMPLE_HANDS[0];
  if (!hand) return null;
  const gesture = classifyGesture(hand.landmarks);

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-surface">
      <HandSkeleton
        landmarks={hand.landmarks}
        label={`${ui.hand.description}: ${ui.hand.gestures[gesture]}`}
        className="mx-auto h-72 w-full p-5 sm:h-96"
      />
      <div role="group" aria-label={ui.hand.label} className="grid grid-cols-4 border-y border-line">
        {SAMPLE_HANDS.map(({ id }, index) => (
          <button
            key={id}
            type="button"
            aria-pressed={index === selected}
            onClick={() => {
              setTouched(true);
              setSelected(index);
            }}
            className={`min-h-12 border-l border-line text-xs font-medium transition first:border-l-0 focus-visible:-outline-offset-2 sm:text-sm ${
              index === selected ? 'bg-accent text-on-accent' : 'text-muted hover:bg-raised hover:text-ink'
            }`}
          >
            {ui.hand.gestures[id]}
          </button>
        ))}
      </div>
      <figcaption className="px-5 py-4 text-sm">
        <p className="min-h-12 font-medium sm:min-h-0">{ui.hand.effects[gesture]}</p>
        <p className="mt-1 text-muted">{ui.hand.source}</p>
      </figcaption>
    </figure>
  );
}
