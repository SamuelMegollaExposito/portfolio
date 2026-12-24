import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { profile } from '../data/portfolio';
import { usePreferences } from '../preferences/context';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { ContactForm } from './ContactForm';
import { ButtonLink, Reveal } from './ui';

type CopyState = 'idle' | 'copied' | 'failed';

function CopyEmailButton() {
  const { ui } = usePreferences();
  const [state, setState] = useState<CopyState>('idle');

  useEffect(() => {
    if (state === 'idle') return;
    const timer = setTimeout(() => setState('idle'), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setState('copied');
    } catch {
      setState('failed');
    }
  };

  const label = { idle: ui.copyEmail, copied: ui.copied, failed: ui.copyFailed }[state];

  return (
    <button
      type="button"
      onClick={() => void copy()}
      className="inline-flex min-h-11 items-center gap-2 rounded-md bg-raised px-3.5 text-sm font-semibold transition hover:bg-line"
    >
      {state === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      <span aria-live="polite">{label}</span>
    </button>
  );
}

export function Contact() {
  const { ui } = usePreferences();
  return (
    <footer id="contact" className="mt-8 bg-surface">
      <Reveal className="shell grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <h2 className="text-3xl font-bold sm:text-4xl">{ui.contactTitle}</h2>
          <p className="mt-3 max-w-xl text-lg text-muted">{ui.contactIntro}</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 block w-fit max-w-full text-[clamp(1.25rem,5vw,1.875rem)] leading-tight font-semibold tracking-tight underline decoration-line decoration-2 underline-offset-8 transition hover:decoration-accent"
          >
            {profile.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <CopyEmailButton />
            <ButtonLink href={profile.linkedinUrl}>
              <LinkedinIcon />
              LinkedIn
            </ButtonLink>
            <ButtonLink href={profile.githubUrl}>
              <GithubIcon />
              GitHub
            </ButtonLink>
          </div>
        </div>
        {profile.contactFormKey && <ContactForm accessKey={profile.contactFormKey} />}
      </Reveal>
      <div className="border-t border-line">
        <p className="shell pt-6 pb-28 text-sm md:pb-6 text-muted">
          © {new Date().getFullYear()} {profile.name}. {ui.footer}
        </p>
      </div>
    </footer>
  );
}
