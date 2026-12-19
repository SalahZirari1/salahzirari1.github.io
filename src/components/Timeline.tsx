import { useCallback, useRef } from 'react';
import { nav, timeline } from '../content';
import { useLang } from '../lang';
import { reveal, setScrollProgress, useScroll } from '../motion';
import { Section } from './Section';

export function Timeline() {
  const { t } = useLang();
  const ref = useRef<HTMLOListElement>(null);
  useScroll(useCallback(() => setScrollProgress(ref), []));

  return (
    <Section id="path" label={t(nav.path)}>
      <ol className="timeline" reversed ref={ref}>
        {timeline.map((item) => (
          <li key={item.title.en} {...reveal()}>
            <time>{t(item.years)}</time>
            <div>
              <span className="kind">{t(item.kind)}</span>
              <h3>{t(item.title)}</h3>
              <p>{t(item.place)}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
