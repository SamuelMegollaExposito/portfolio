import { ExternalLink } from 'lucide-react';
import { repositories } from '../data/portfolio';
import type { Repository } from '../data/types';
import { repositoryId } from '../lib/repositoryId';
import { usePreferences } from '../preferences/context';
import { GithubIcon } from './BrandIcons';
import { CategoryFilter, Reveal, Section, type CategoryFilterValue } from './ui';

const iconLink =
  'inline-flex size-11 items-center justify-center rounded-md text-muted transition hover:bg-line hover:text-ink';

function RepositoryRow({ repository }: { repository: Repository }) {
  const { ui, t } = usePreferences();
  const title = t(repository.title);
  return (
    <li
      id={repositoryId(repository)}
      tabIndex={-1}
      className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 rounded-lg bg-surface px-5 py-4 outline-none transition hover:bg-raised focus:ring-2 focus:ring-accent md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)_7rem_5.5rem]"
    >
      <div className="min-w-0">
        <h3 className="font-semibold">{title}</h3>
        <p className="truncate font-mono text-xs text-muted">{repository.name}</p>
      </div>
      <p className="col-span-2 row-start-2 text-sm text-muted md:col-span-1 md:row-start-auto">
        {t(repository.description)}
      </p>
      <div className="col-span-2 font-mono text-xs text-muted md:col-span-1">
        <p>
          {repository.language} <span className="md:hidden">· </span>
          <span className="md:block">{repository.year}</span>
        </p>
        {repository.inProgress && <p className="mt-0.5 text-accent">{ui.inProgress}</p>}
      </div>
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

interface MoreWorkProps {
  filter: CategoryFilterValue;
  onFilterChange: (filter: CategoryFilterValue) => void;
}

export function MoreWork({ filter, onFilterChange }: MoreWorkProps) {
  const { ui } = usePreferences();
  const visible = repositories.filter((r) => filter === 'all' || r.categories.includes(filter));

  return (
    <Section id="work" title={ui.workTitle} intro={ui.workIntro}>
      <CategoryFilter items={repositories} value={filter} onChange={onFilterChange} />
      <Reveal>
        <ul className="space-y-2">
          {visible.map((repository) => (
            <RepositoryRow key={repository.name} repository={repository} />
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
