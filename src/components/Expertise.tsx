import { expertise, nav } from '../content';
import { useLang } from '../lang';
import { reveal } from '../motion';
import { Section } from './Section';

export function Expertise() {
  const { t } = useLang();

  return (
    <Section id="expertise" label={t(nav.expertise)}>
      <div className="services">
        {expertise.map((e, i) => (
          <div key={e.title.en} {...reveal(i)}>
            <h3>{t(e.title)}</h3>
            <p>{t(e.body)}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
