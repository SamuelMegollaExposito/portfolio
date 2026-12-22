import { motion } from 'framer-motion';
import type { ComponentProps, ReactNode } from 'react';
import type { Category } from '../data/types';
import { usePreferences } from '../preferences/context';

/** Fades content in the first time it enters the viewport. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px' }}
      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}

export function Section({ id, title, intro, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 sm:py-28">
      <div className="shell">
        <Reveal className="mb-10 max-w-2xl sm:mb-12">
          <h2 id={`${id}-title`} className="text-3xl font-semibold sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-3 text-lg text-muted">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

const buttonStyles = {
  primary: 'bg-accent text-on-accent hover:opacity-90',
  secondary: 'border border-line bg-surface text-ink hover:border-muted',
} as const;

interface ButtonLinkProps extends ComponentProps<'a'> {
  variant?: keyof typeof buttonStyles;
}

/** Link styled as a button. Absolute web addresses open in a new tab. */
export function ButtonLink({ variant = 'secondary', className = '', href, ...props }: ButtonLinkProps) {
  const external = href?.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {};
  return (
    <a
      href={href}
      {...external}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition ${buttonStyles[variant]} ${className}`}
      {...props}
    />
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-raised px-2 py-0.5 font-mono text-xs text-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}

export type CategoryFilterValue = Category | 'all';

const FILTERS: CategoryFilterValue[] = ['all', 'full-stack', 'systems', 'university'];

interface CategoryFilterProps {
  items: readonly { categories: Category[] }[];
  value: CategoryFilterValue;
  onChange: (value: CategoryFilterValue) => void;
}

export function CategoryFilter({ items, value, onChange }: CategoryFilterProps) {
  const { ui } = usePreferences();
  return (
    <div role="group" aria-label={ui.filterLabel} className="mb-8 flex flex-wrap gap-2">
      {FILTERS.map((filter) => {
        const count = filter === 'all' ? items.length : items.filter((i) => i.categories.includes(filter)).length;
        const active = filter === value;
        return (
          <button
            key={filter}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(filter)}
            className={`min-h-11 rounded-lg border px-4 text-sm font-medium transition ${
              active ? 'border-ink bg-ink text-bg' : 'border-line text-muted hover:border-muted hover:text-ink'
            }`}
          >
            {ui.categories[filter]} <span className="ml-1 font-mono text-xs">{count}</span>
          </button>
        );
      })}
    </div>
  );
}
