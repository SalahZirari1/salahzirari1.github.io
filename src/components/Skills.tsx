import type { CSSProperties } from 'react';
import { languages, nav, skills } from '../content';
import { useLang } from '../lang';
import { reveal } from '../motion';
import { Section } from './Section';

export function Skills() {
  const { t } = useLang();

  return (
    <Section id="skills" label={t(nav.skills)}>
      <div className="skills">
        {skills.map((group, g) => (
          <div key={group.title.en} {...reveal(g % 3)}>
            <h3>{t(group.title)}</h3>
            <ul>
              {group.items.map((item, n) => (
                <li key={item} style={{ '--n': n } as CSSProperties}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="langs" {...reveal()}>
        {languages.map((l) => (
          <div key={l.name.en}>
            <strong>{t(l.name)}</strong>
            <span>{t(l.level)}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
