import { MotionConfig } from 'framer-motion';
import { useState } from 'react';
import { flushSync } from 'react-dom';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { FeaturedProjects } from './components/FeaturedProjects';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileNav } from './components/MobileNav';
import { MoreWork } from './components/MoreWork';
import { ProjectDrawer } from './components/ProjectDrawer';
import { Spotlight } from './components/Spotlight';
import { TechStack } from './components/TechStack';
import type { CategoryFilterValue } from './components/ui';
import type { FeaturedProject, Repository } from './data/types';
import { repositoryId } from './lib/repositoryId';
import { usePreferences } from './preferences/context';

export function App() {
  const { ui } = usePreferences();
  const [openProject, setOpenProject] = useState<FeaturedProject | null>(null);
  const [workFilter, setWorkFilter] = useState<CategoryFilterValue>('all');

  const showRepository = (repository: Repository) => {
    // The row has to be on the page before scrolling to it, so any filter is cleared first.
    flushSync(() => setWorkFilter('all'));
    const row = document.getElementById(repositoryId(repository));
    row?.scrollIntoView({ block: 'center' });
    row?.focus({ preventScroll: true });
  };

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        {ui.skipToContent}
      </a>
      <Spotlight />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero onOpenProject={setOpenProject} onShowRepository={showRepository} />
        <FeaturedProjects onOpen={setOpenProject} />
        <MoreWork filter={workFilter} onFilterChange={setWorkFilter} />
        <TechStack />
        <About />
      </main>
      <Contact />
      <MobileNav />
      {openProject && <ProjectDrawer project={openProject} onClose={() => setOpenProject(null)} />}
    </MotionConfig>
  );
}
