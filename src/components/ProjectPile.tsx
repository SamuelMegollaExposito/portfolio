import { useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { featuredProjects } from '../data/portfolio';
import type { FeaturedProject } from '../data/types';
import type { BlockPile } from '../lib/blockPile';
import { usePreferences } from '../preferences/context';

const tones = ['bg-accent text-on-accent', 'bg-ink text-bg', 'bg-raised text-ink ring-1 ring-inset ring-muted/40'];

export interface ProjectPileProps {
  onOpenProject: (project: FeaturedProject) => void;
}

/** A pile of projects with real physics. Blocks can be thrown, and a click shows the project. */
export function ProjectPile({ onOpenProject }: ProjectPileProps) {
  const { ui, t, language } = usePreferences();
  const reducedMotion = useReducedMotion();
  const area = useRef<HTMLDivElement>(null);
  const pile = useRef<BlockPile | null>(null);

  // Titles change width with the language, so the pile is rebuilt when it changes.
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
  }, [reducedMotion, language]);

  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-line bg-surface">
      <div
        ref={area}
        role="group"
        aria-label={ui.pile.label}
        className="group/pile relative h-112 overflow-clip select-none"
      >
        {featuredProjects.map((project, index) => (
          <button
            key={project.slug}
            type="button"
            data-block
            onClick={() => onOpenProject(project)}
            className={`invisible absolute top-0 left-0 rounded-xl px-5 py-3.5 text-2xl touch-none leading-none font-semibold tracking-tight whitespace-nowrap will-change-transform group-data-dragging/pile:cursor-grabbing hover:brightness-110 ${tones[index % tones.length]}`}
          >
            {t(project.title)}
          </button>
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
