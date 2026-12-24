import { useSyncExternalStore } from 'react';

export const SECTIONS = ['projects', 'work', 'stack', 'about', 'contact'] as const;

export type SectionId = (typeof SECTIONS)[number];

function subscribe(notify: () => void) {
  window.addEventListener('scroll', notify, { passive: true });
  window.addEventListener('resize', notify);
  return () => {
    window.removeEventListener('scroll', notify);
    window.removeEventListener('resize', notify);
  };
}

function currentSection(): SectionId | null {
  const { scrollHeight } = document.documentElement;
  // On tall screens the last section never reaches the reading line.
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2) return 'contact';
  const line = window.innerHeight * 0.4;
  const started = SECTIONS.filter((id) => {
    const element = document.getElementById(id);
    return element !== null && element.getBoundingClientRect().top <= line;
  });
  return started.at(-1) ?? null;
}

/** The section being read, or null while the visitor is at the top of the page. */
export function useActiveSection(): SectionId | null {
  return useSyncExternalStore(subscribe, currentSection);
}
