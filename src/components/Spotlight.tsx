import { useEffect, useRef } from 'react';

/** Soft glow that follows the mouse. Not shown on touch screens or with reduced motion (see index.css). */
export function Spotlight() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !glow.current) return;
      glow.current.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      glow.current.style.opacity = '1';
    };
    const hide = () => {
      if (glow.current) glow.current.style.opacity = '0';
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
    };
  }, []);

  return (
    <div aria-hidden="true" className="spotlight pointer-events-none fixed inset-0 z-30 overflow-hidden">
      <div ref={glow} className="spotlight-glow" />
    </div>
  );
}
