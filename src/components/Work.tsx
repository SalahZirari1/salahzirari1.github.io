import { featured, nav, otherWork } from '../content';
import { useLang } from '../lang';
import { reveal, trackPointer } from '../motion';
import { CountUp } from './CountUp';
import { Market } from './Market';
import { Section, Tags } from './Section';

export function Work() {
  const { t } = useLang();

  return (
    <Section id="work" label={t(nav.work)}>
      <div className="case">
        <div {...reveal()}>
          <p className="meta">{t(featured.meta)}</p>
          <h2>{t(featured.title)}</h2>
          <p className="lede">{t(featured.lede)}</p>
        </div>
        <div {...reveal()}>
          <Market />
        </div>
        <dl className="case-stats" {...reveal()}>
          {featured.stats.map((s) => (
            <div key={s.label.en}>
              <dt>{t(s.label)}</dt>
              <dd><CountUp value={s.value} /></dd>
            </div>
          ))}
        </dl>
        <ul className="points">
          {featured.points.map((p, i) => (
            <li key={p.title.en} {...reveal(i % 2)}>
              <strong>{t(p.title)}</strong>
              <p>{t(p.body)}</p>
            </li>
          ))}
        </ul>
        <Tags items={featured.tags} />
      </div>

      <div className="more-work">
        {otherWork.map((w, i) => (
          <article className="card" key={w.title.en} onPointerMove={trackPointer} {...reveal(i)}>
            <p className="meta">{t(w.meta)}</p>
            <h3>{t(w.title)}</h3>
            <p>{t(w.body)}</p>
            <Tags items={w.tags} />
          </article>
        ))}
      </div>
    </Section>
  );
}
