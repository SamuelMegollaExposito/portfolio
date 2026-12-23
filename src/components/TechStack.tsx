import { skillGroups } from '../data/portfolio';
import { usePreferences } from '../preferences/context';
import { Reveal, Section } from './ui';

export function TechStack() {
  const { ui, t } = usePreferences();
  return (
    <Section id="stack" title={ui.stackTitle}>
      <Reveal className="grid gap-4 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.id} className="rounded-lg bg-surface p-6">
            <h3 className="text-lg font-semibold">{t(group.title)}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill} className="rounded-md bg-raised px-2.5 py-1 font-mono text-sm text-muted">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
