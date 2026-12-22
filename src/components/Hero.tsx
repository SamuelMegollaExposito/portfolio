import { motion } from 'framer-motion';
import { ArrowDown, FileDown, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio';
import { asset } from '../lib/asset';
import { usePreferences } from '../preferences/context';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { StackPile } from './StackPile';
import { ButtonLink } from './ui';

export function Hero() {
  const { ui, t } = usePreferences();

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="shell grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.35fr_1fr] lg:gap-16"
    >
      <div className="min-w-0">
        <h1 className="text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
          {profile.name}
        </h1>
        <p className="mt-6 text-xl font-medium sm:text-2xl">{t(profile.role)}</p>
        <p className="mt-2 flex items-center gap-2 text-muted">
          <MapPin size={16} aria-hidden="true" className="shrink-0" />
          {t(profile.location)}
        </p>
        <p className="mt-6 max-w-xl text-lg text-muted">{t(profile.bio)}</p>
        <p className="mt-6 flex items-center gap-2.5 font-medium">
          <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
          {t(profile.availability)}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="#projects" variant="primary">
            {ui.viewProjects}
            <ArrowDown size={16} aria-hidden="true" />
          </ButtonLink>
          {profile.cvPath && (
            <ButtonLink href={asset(profile.cvPath)} download="CV-Samuel-Megolla-Exposito.pdf">
              <FileDown size={18} aria-hidden="true" />
              {ui.downloadCv}
            </ButtonLink>
          )}
          <ButtonLink href={profile.githubUrl}>
            <GithubIcon />
            GitHub
          </ButtonLink>
          <ButtonLink href={profile.linkedinUrl}>
            <LinkedinIcon />
            LinkedIn
          </ButtonLink>
          <ButtonLink href={`mailto:${profile.email}`}>
            <Mail size={18} aria-hidden="true" />
            {ui.email}
          </ButtonLink>
        </div>
      </div>
      <StackPile />
    </motion.section>
  );
}
