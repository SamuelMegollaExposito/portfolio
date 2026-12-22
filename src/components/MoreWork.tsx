import { ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { repositories } from '../data/portfolio';
import type { Repository } from '../data/types';
import { usePreferences } from '../preferences/context';
import { GithubIcon } from './BrandIcons';
import { CategoryFilter, Reveal, Section, type CategoryFilterValue } from './ui';

const iconLink =
  'inline-flex size-11 items-center justify-center rounded-lg text-muted transition hover:bg-raised hover:text-ink';

function RepositoryRow({ repository }: { repository: Repository }) {
  const { ui, t } = usePreferences();
  const title = t(repository.title);
  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-t border-line py-4 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_6rem_5.5rem]">
      <div className="min-w-0">
        <h4 className="font-medium">
          {title}
          {repository.inProgress && (
            <span className="ml-2 rounded-md border border-accent px-1.5 py-0.5 text-xs whitespace-nowrap text-accent">
              {ui.inProgress}
            </span>
          )}
        </h4>
        <p className="truncate font-mono text-xs text-muted">{repository.name}</p>
      </div>
      <p className="col-span-2 row-start-2 text-sm text-muted md:col-span-1 md:row-start-auto">
        {t(repository.description)}
      </p>
      <p className="col-span-2 font-mono text-xs text-muted md:col-span-1">{repository.language}</p>
      <div className="col-start-2 row-start-1 flex justify-end md:col-start-auto md:row-start-auto">
        {repository.demoUrl && (
          <a
            href={repository.demoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${ui.liveDemo}: ${title}`}
            title={ui.liveDemo}
            className={iconLink}
          >
            <ExternalLink size={18} aria-hidden="true" />
          </a>
        )}
        <a
          href={repository.repoUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${ui.github}: ${title}`}
          title={ui.github}
          className={iconLink}
        >
          <GithubIcon />
        </a>
      </div>
    </li>
  );
}

export function MoreWork() {
  const { ui } = usePreferences();
  const [filter, setFilter] = useState<CategoryFilterValue>('all');
  const visible = repositories.filter((r) => filter === 'all' || r.categories.includes(filter));
  const years = [...new Set(visible.map((r) => r.year))].sort((a, b) => b - a);

  return (
    <Section id="work" title={ui.workTitle} intro={ui.workIntro}>
      <CategoryFilter items={repositories} value={filter} onChange={setFilter} />
      <div className="space-y-10">
        {years.map((year) => (
          <Reveal key={year} className="grid gap-x-8 gap-y-3 lg:grid-cols-[7rem_minmax(0,1fr)]">
            <h3 className="text-2xl font-semibold lg:pt-3">{year}</h3>
            <ul className="border-b border-line">
              {visible
                .filter((r) => r.year === year)
                .map((repository) => (
                  <RepositoryRow key={repository.name} repository={repository} />
                ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
