import { skillGroups } from '../data/portfolio';
import { usePreferences } from '../preferences/context';
import { Reveal, Section } from './ui';

export function TechStack() {
  const { ui, t } = usePreferences();
  return (
    <Section id="stack" title={ui.stackTitle}>
      <Reveal className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div key={group.id}>
            <h3 className="border-b border-ink pb-3 text-lg font-semibold">{t(group.title)}</h3>
            <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-1">
              {group.skills.map((skill) => (
                <li key={skill} className="border-b border-line py-2.5 text-muted">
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
