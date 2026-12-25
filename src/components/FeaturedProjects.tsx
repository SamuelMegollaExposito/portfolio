import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { featuredProjects } from '../data/portfolio';
import type { FeaturedProject } from '../data/types';
import { usePreferences } from '../preferences/context';
import { ProjectCover } from './ProjectCover';
import { ProjectLinks } from './ProjectLinks';
import { CategoryFilter, Section, Tags, type CategoryFilterValue } from './ui';

interface ProjectCardProps {
  project: FeaturedProject;
  onOpen: () => void;
}

function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const { ui, t } = usePreferences();
  const title = t(project.title);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface transition duration-300 hover:border-muted motion-safe:hover:-translate-y-1">
      <div className="overflow-hidden border-b border-line">
        <div className="transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.025]">
          <ProjectCover cover={project.cover} />
        </div>
      </div>
      <div className="flex grow flex-col p-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-xl font-semibold">{title}</h3>
          <span className="shrink-0 font-mono text-xs text-muted">{project.year}</span>
        </div>
        <p className="mt-2 text-[0.9375rem] leading-normal text-pretty">{t(project.summary)}</p>
        <p className="mt-2 mb-4 text-sm text-pretty text-muted">{t(project.demonstrates)}</p>
        <div className="mt-auto">
          <Tags items={project.stack} />
          <div className="relative z-10 mt-5 flex w-fit flex-wrap gap-2">
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
      {/* Covers the card so that clicking anywhere outside the links opens the details. */}
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        aria-label={`${ui.details}: ${title}`}
        className="absolute inset-0 flex items-end justify-end rounded-lg p-5 focus-visible:-outline-offset-2"
      >
        <span className="flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent">
          {ui.details}
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
          />
        </span>
      </button>
    </article>
  );
}

export function FeaturedProjects({ onOpen }: { onOpen: (project: FeaturedProject) => void }) {
  const { ui } = usePreferences();
  const [filter, setFilter] = useState<CategoryFilterValue>('all');
  const visible = featuredProjects.filter((p) => filter === 'all' || p.categories.includes(filter));

  return (
    <Section id="projects" title={ui.projectsTitle} intro={ui.projectsIntro}>
      <CategoryFilter items={featuredProjects} value={filter} onChange={setFilter} />
      <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, index) => (
            <motion.li
              key={project.slug}
              layout="position"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: (index % 3) * 0.08 } }}
              viewport={{ once: true, margin: '0px 0px -60px' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="min-w-0"
            >
              <ProjectCard project={project} onOpen={() => onOpen(project)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </Section>
  );
}
