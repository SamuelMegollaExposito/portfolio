import { ExternalLink } from 'lucide-react';
import { repositories } from '../data/portfolio';
import type { Repository, WorkGroup } from '../data/types';
import { usePreferences } from '../preferences/context';
import { GithubIcon } from './BrandIcons';
import { Reveal, Section } from './ui';

const GROUPS: WorkGroup[] = ['web', 'algorithms', 'security'];

const iconLink =
  'inline-flex size-11 items-center justify-center rounded-md text-muted transition hover:bg-line hover:text-ink';

function RepositoryRow({ repository }: { repository: Repository }) {
  const { ui, t } = usePreferences();
  const title = t(repository.title);
  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-2 rounded-lg bg-surface px-5 py-3.5 transition hover:bg-raised md:grid-cols-[minmax(0,12.5rem)_minmax(0,1fr)_6.25rem_5.5rem]">
      <div className="min-w-0">
        <h4 className="font-semibold">{title}</h4>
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

export function MoreWork() {
  const { ui } = usePreferences();
  return (
    <Section id="work" title={ui.workTitle} intro={ui.workIntro}>
      <div className="space-y-12">
        {GROUPS.map((group) => (
          <Reveal key={group} className="grid gap-x-10 gap-y-4 lg:grid-cols-[13rem_minmax(0,1fr)]">
            <h3 className="text-lg font-semibold lg:pt-4">{ui.workGroups[group]}</h3>
            <ul className="space-y-2">
              {repositories
                .filter((repository) => repository.group === group)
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
