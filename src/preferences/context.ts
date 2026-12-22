import { createContext, use } from 'react';
import type { Language, Localized } from '../data/types';
import type { UiStrings } from '../i18n/ui';

export type Theme = 'dark' | 'light';

export interface Preferences {
  language: Language;
  theme: Theme;
  toggleLanguage: () => void;
  toggleTheme: () => void;
  /** Interface labels in the current language. */
  ui: UiStrings;
  /** Picks the current language from a localized text. */
  t: (text: Localized) => string;
}

export const PreferencesContext = createContext<Preferences | null>(null);

export function usePreferences(): Preferences {
  const value = use(PreferencesContext);
  if (!value) throw new Error('usePreferences must be used inside PreferencesProvider');
  return value;
}
