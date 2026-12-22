import { Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { profile } from '../data/portfolio';
import { usePreferences } from '../preferences/context';

const SECTIONS = ['projects', 'work', 'stack', 'about', 'contact'] as const;

const controlStyles =
  'inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg px-2 text-sm text-muted transition hover:bg-raised hover:text-ink';

export function Header() {
  const { ui, language, theme, toggleLanguage, toggleTheme } = usePreferences();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = SECTIONS.map((id) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setMenuOpen(false)}
      className="flex min-h-11 items-center rounded-lg px-3 text-sm text-muted transition hover:text-ink"
    >
      {ui.nav[id]}
    </a>
  ));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#main" className="font-semibold tracking-tight">
          {profile.name.split(' ').slice(0, 2).join(' ')}
        </a>
        <div className="flex items-center">
          <nav className="mr-3 hidden md:flex">{links}</nav>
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
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={ui.menu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className={`${controlStyles} md:hidden`}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" hidden={!menuOpen} className="border-t border-line px-3 py-2 md:hidden">
        {links}
      </nav>
    </header>
  );
}
