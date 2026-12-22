import { useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { heroBlocks } from '../data/portfolio';
import type { HeroBlock } from '../data/types';
import type { BlockPile } from '../lib/blockPile';
import { usePreferences } from '../preferences/context';

const sizes: Record<HeroBlock['size'], string> = {
  lg: 'px-5 py-3 text-xl sm:px-6 sm:py-4 sm:text-3xl',
  md: 'px-4 py-2.5 text-base sm:px-5 sm:py-3 sm:text-xl',
  sm: 'px-3.5 py-2 text-sm sm:px-4 sm:py-2.5 sm:text-base',
};

const tones: Record<HeroBlock['tone'], string> = {
  accent: 'bg-accent text-on-accent',
  ink: 'bg-ink text-bg',
  soft: 'bg-raised text-ink ring-1 ring-inset ring-muted/40',
};

/** A pile of blocks with real physics that visitors can grab and throw. */
export function StackPile() {
  const { ui } = usePreferences();
  const reducedMotion = useReducedMotion();
  const area = useRef<HTMLDivElement>(null);
  const pile = useRef<BlockPile | null>(null);

  useEffect(() => {
    let cancelled = false;
    // The physics engine loads on its own so that it never delays the text of the page.
    void Promise.all([import('../lib/blockPile'), document.fonts.ready]).then(([{ createBlockPile }]) => {
      if (cancelled || !area.current) return;
      const elements = [...area.current.querySelectorAll<HTMLElement>('[data-block]')];
      pile.current = createBlockPile(area.current, elements, { animateEntry: !reducedMotion });
    });
    return () => {
      cancelled = true;
      pile.current?.destroy();
      pile.current = null;
    };
  }, [reducedMotion]);

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-line bg-surface">
      {/* Decorative: the same technologies are listed as text in the tech stack section. */}
      <div
        ref={area}
        aria-hidden="true"
        className="relative h-80 cursor-grab overflow-hidden select-none data-dragging:cursor-grabbing sm:h-112"
      >
        {heroBlocks.map((block) => (
          <div
            key={block.label}
            data-block
            className={`invisible absolute top-0 left-0 rounded-xl leading-none font-semibold tracking-tight whitespace-nowrap will-change-transform ${sizes[block.size]} ${tones[block.tone]}`}
          >
            {block.label}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-line py-2 pr-2 pl-5">
        <p className="text-sm text-muted">{ui.pile.hint}</p>
        <button
          type="button"
          onClick={() => pile.current?.drop()}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-medium transition hover:bg-raised"
        >
          <RotateCcw size={16} aria-hidden="true" />
          {ui.pile.again}
        </button>
      </div>
    </div>
  );
}
