import { Code, FolderGit2, Layers, Mail, User, type LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SECTIONS, useActiveSection, type SectionId } from '../lib/sections';
import { usePreferences } from '../preferences/context';

const icons: Record<SectionId, LucideIcon> = {
  projects: FolderGit2,
  work: Code,
  stack: Layers,
  about: User,
  contact: Mail,
};

/** True while scrolling down, false when scrolling up or near the top. */
function useCompact() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      if (y > 80 && Math.abs(y - last) < 8) return;
      setCompact(y > 80 && y > last);
      last = y;
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return compact;
}

/** Section bar fixed to the bottom of small screens. It shrinks to icons while scrolling down. */
export function MobileNav() {
  const { ui } = usePreferences();
  const active = useActiveSection();
  const compact = useCompact();

  return (
    <nav
      aria-label={ui.menu}
      data-compact={compact}
      className="mobile-nav pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-3 max-[359px]:px-2 md:hidden"
    >
      <div
        className={`pointer-events-auto grid w-full grid-cols-5 rounded-2xl border border-line bg-surface/95 p-1 shadow-lg shadow-black/15 backdrop-blur-md transition-[max-width] duration-300 motion-reduce:transition-none ${compact ? 'max-w-68' : 'max-w-100'}`}
      >
        {SECTIONS.map((id) => {
          const Icon = icons[id];
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              className={`flex min-w-0 flex-col items-center justify-center rounded-xl text-muted transition-[min-height,color,background-color] duration-300 aria-[current]:bg-raised aria-[current]:text-accent motion-reduce:transition-none ${compact ? 'min-h-11' : 'min-h-13'}`}
            >
              <Icon size={19} aria-hidden="true" />
              <span
                className={`grid max-w-full transition-all duration-300 motion-reduce:transition-none ${compact ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'}`}
              >
                <span className="overflow-hidden px-px text-[0.625rem] [word-spacing:0] leading-4 font-medium tracking-tight whitespace-nowrap">
                  {ui.nav[id]}
                </span>
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
