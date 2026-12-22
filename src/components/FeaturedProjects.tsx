import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { featuredProjects } from '../data/portfolio';
import type { FeaturedProject } from '../data/types';
import { usePreferences } from '../preferences/context';
import { ProjectCover } from './ProjectCover';
import { ProjectDrawer } from './ProjectDrawer';
import { ProjectLinks } from './ProjectLinks';
import { CategoryFilter, Section, Tags, type CategoryFilterValue } from './ui';

interface ProjectCardProps {
  project: FeaturedProject;
  onOpen: () => void;
}

function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const { ui, t } = usePreferences();
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-muted">
      <div className="border-b border-line">
        <ProjectCover cover={project.cover} />
      </div>
      <div className="flex grow flex-col p-6 sm:p-7">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-2xl font-semibold">{project.title}</h3>
          <span className="shrink-0 font-mono text-xs text-muted">{project.year}</span>
        </div>
        <p className="mt-2">{t(project.summary)}</p>
        <p className="mt-3 mb-5 text-sm text-muted">
          <span className="font-medium text-ink">{ui.demonstrates}:</span> {t(project.demonstrates)}
        </p>
        <div className="mt-auto">
          <Tags items={project.stack} />
          <div className="relative z-10 mt-6 flex w-fit flex-wrap gap-3">
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
      {/* Covers the card so that clicking anywhere outside the links opens the details. */}
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        aria-label={`${ui.details}: ${project.title}`}
        className="absolute inset-0 flex items-end justify-end rounded-2xl p-6 focus-visible:-outline-offset-2 sm:p-7"
      >
        <span className="flex min-h-11 items-center text-sm font-medium text-accent underline-offset-4 group-hover:underline">
          {ui.details}
        </span>
      </button>
    </article>
  );
}

export function FeaturedProjects() {
  const { ui } = usePreferences();
  const [filter, setFilter] = useState<CategoryFilterValue>('all');
  const [openProject, setOpenProject] = useState<FeaturedProject | null>(null);
  const visible = featuredProjects.filter((p) => filter === 'all' || p.categories.includes(filter));

  return (
    <Section id="projects" title={ui.projectsTitle} intro={ui.projectsIntro}>
      <CategoryFilter items={featuredProjects} value={filter} onChange={setFilter} />
      <ul className="grid gap-6 lg:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              key={project.slug}
              layout="position"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="min-w-0"
            >
              <ProjectCard project={project} onOpen={() => setOpenProject(project)} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {openProject && <ProjectDrawer project={openProject} onClose={() => setOpenProject(null)} />}
    </Section>
  );
}
