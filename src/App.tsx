import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { FeaturedProjects } from './components/FeaturedProjects';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MoreWork } from './components/MoreWork';
import { Spotlight } from './components/Spotlight';
import { TechStack } from './components/TechStack';
import { usePreferences } from './preferences/context';

export function App() {
  const { ui } = usePreferences();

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
        <Hero />
        <FeaturedProjects />
        <MoreWork />
        <TechStack />
        <About />
      </main>
      <Contact />
    </MotionConfig>
  );
}
