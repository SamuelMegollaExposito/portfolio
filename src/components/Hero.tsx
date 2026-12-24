import { motion } from 'framer-motion';
import { FileDown, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio';
import { asset } from '../lib/asset';
import { useMediaQuery } from '../lib/useMediaQuery';
import { usePreferences } from '../preferences/context';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { ProjectPile, type ProjectPileProps } from './ProjectPile';
import { ButtonLink } from './ui';

export function Hero(pileProps: ProjectPileProps) {
  const { ui, t } = usePreferences();
  const isDesktop = useMediaQuery('(min-width: 64rem)');

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="shell grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.35fr_1fr] lg:gap-16"
    >
      <div className="min-w-0">
        <h1 className="text-[clamp(2.5rem,6.2vw,4.75rem)] leading-[1.02] font-bold tracking-[-0.04em]">
          {profile.name}
        </h1>
        <p className="mt-6 text-lg font-semibold sm:text-xl">{t(profile.role)}</p>
        <p className="mt-2 flex items-center gap-2 font-mono text-sm text-muted">
          <MapPin size={16} aria-hidden="true" className="shrink-0" />
          {t(profile.location)}
        </p>
        <div className="mt-6 max-w-xl space-y-3 text-muted sm:text-[1.0625rem]">
          {profile.bio.map((paragraph) => (
            <p key={paragraph.en}>{t(paragraph)}</p>
          ))}
        </div>
        <p className="mt-6 flex items-center gap-2.5 font-medium">
          <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
          {t(profile.availability)}
        </p>
        {/* Two tidy rows on phones, a single row from the sm breakpoint. */}
        <div className="mt-8 grid grid-cols-6 gap-2 *:col-span-2 *:first:col-span-3 *:nth-2:col-span-3 max-[379px]:*:nth-[n+3]:[&_svg]:hidden sm:flex">
          <ButtonLink href="#projects" variant="primary">
            {ui.nav.projects}
          </ButtonLink>
          {profile.cvPath && (
            <ButtonLink
              href={asset(profile.cvPath)}
              download="CV-Samuel-Megolla-Exposito.pdf"
              aria-label={ui.downloadCv}
              title={ui.downloadCv}
            >
              <FileDown size={17} aria-hidden="true" />
              CV
            </ButtonLink>
          )}
          <ButtonLink href={profile.githubUrl}>
            <GithubIcon size={17} />
            GitHub
          </ButtonLink>
          <ButtonLink href={profile.linkedinUrl}>
            <LinkedinIcon size={17} />
            LinkedIn
          </ButtonLink>
          <ButtonLink href={`mailto:${profile.email}`}>
            <Mail size={17} aria-hidden="true" />
            {ui.email}
          </ButtonLink>
        </div>
      </div>
      {isDesktop && <ProjectPile {...pileProps} />}
    </motion.section>
  );
}
