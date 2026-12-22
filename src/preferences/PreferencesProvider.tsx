import { useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Language } from '../data/types';
import { UI } from '../i18n/ui';
import { PreferencesContext, type Preferences, type Theme } from './context';

// Storage throws when the browser blocks it. Preferences then last for the visit only.
function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function save(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Nothing to do: the in-memory state is still correct.
  }
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => (read('language') === 'es' ? 'es' : 'en'));
  const [theme, setTheme] = useState<Theme>(() => (read('theme') === 'light' ? 'light' : 'dark'));

  useEffect(() => {
    document.documentElement.lang = language;
    save('language', language);
  }, [language]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0c0d0f' : '#ffffff');
    save('theme', theme);
  }, [theme]);

  const value = useMemo<Preferences>(
    () => ({
      language,
      theme,
      toggleLanguage: () => setLanguage((current) => (current === 'en' ? 'es' : 'en')),
      toggleTheme: () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
      ui: UI[language],
      t: (text) => text[language],
    }),
    [language, theme],
  );

  return <PreferencesContext value={value}>{children}</PreferencesContext>;
}
