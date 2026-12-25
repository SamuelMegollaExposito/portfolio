import { ExternalLink } from 'lucide-react';
import type { FeaturedProject } from '../data/types';
import { usePreferences } from '../preferences/context';
import { GithubIcon } from './BrandIcons';
import { ButtonLink } from './ui';

export function ProjectLinks({ project }: { project: FeaturedProject }) {
  const { ui, t } = usePreferences();
  return (
    <>
      <ButtonLink href={project.repoUrl} aria-label={`${ui.github}: ${t(project.title)}`}>
        <GithubIcon />
        {ui.github}
      </ButtonLink>
      {project.demoUrl && (
        <ButtonLink href={project.demoUrl} aria-label={`${ui.liveDemo}: ${t(project.title)}`}>
          <ExternalLink size={16} aria-hidden="true" />
          {ui.liveDemo}
        </ButtonLink>
      )}
    </>
  );
}
