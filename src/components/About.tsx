import { GraduationCap } from 'lucide-react';
import { aboutParagraphs, education } from '../data/portfolio';
import { usePreferences } from '../preferences/context';
import { Reveal, Section } from './ui';

export function About() {
  const { ui, t } = usePreferences();
  return (
    <Section id="about" title={ui.aboutTitle}>
      <Reveal className="grid items-start gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div className="space-y-5 text-lg">
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph.en}>{t(paragraph)}</p>
          ))}
        </div>
        <div className="rounded-lg bg-surface p-6 sm:p-8">
          <GraduationCap size={28} aria-hidden="true" className="text-accent" />
          <h3 className="mt-4 text-xl font-semibold">{t(education.degree)}</h3>
          <p className="mt-1">{t(education.school)}</p>
          <p className="mt-1 font-mono text-sm text-muted">{t(education.period)}</p>
          <h4 className="mt-6 font-medium">{ui.courseworkTitle}</h4>
          <ul className="mt-2 space-y-1 text-muted">
            {education.coursework.map((course) => (
              <li key={course.en}>{t(course)}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
