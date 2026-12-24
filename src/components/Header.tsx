import { Languages, Moon, Sun } from 'lucide-react';
import { profile } from '../data/portfolio';
import { SECTIONS, useActiveSection } from '../lib/sections';
import { usePreferences } from '../preferences/context';

const controlStyles =
  'inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg px-2 text-sm text-muted transition hover:bg-raised hover:text-ink';

/** Stays at the top from the md breakpoint. Smaller screens navigate with `MobileNav`. */
export function Header() {
  const { ui, language, theme, toggleLanguage, toggleTheme } = usePreferences();
  const active = useActiveSection();

  return (
    <header className="top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md md:sticky">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#main" className="font-semibold tracking-tight">
          {profile.name.split(' ').slice(0, 2).join(' ')}
        </a>
        <div className="flex items-center">
          <nav aria-label={ui.menu} className="mr-3 hidden md:flex">
            {SECTIONS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm text-muted transition hover:text-ink aria-[current]:text-accent"
              >
                {ui.nav[id]}
              </a>
            ))}
          </nav>
          <button type="button" onClick={toggleLanguage} aria-label={ui.switchLanguage} className={controlStyles}>
            <Languages size={18} aria-hidden="true" />
            <span className="font-mono text-xs">{language === 'en' ? 'ES' : 'EN'}</span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? ui.toLight : ui.toDark}
            className={controlStyles}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
