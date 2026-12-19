import type { CSSProperties } from 'react';
import { LINKEDIN, figures, hero } from '../content';
import { useLang } from '../lang';
import { CountUp } from './CountUp';
import { LinkedInIcon, MailIcon } from './Icons';
import { Pipeline } from './Pipeline';

const NAME = 'Salah Zirari';

function AnimatedName() {
  let i = 0;
  return (
    <h1 aria-label={NAME}>
      {NAME.split(' ').map((word, w) => (
        <span key={word} aria-hidden="true">
          {w > 0 && ' '}
          <span className="word">
            {[...word].map((letter, l) => (
              <span key={l} className="letter" style={{ '--i': i++ } as CSSProperties}>{letter}</span>
            ))}
          </span>
        </span>
      ))}
    </h1>
  );
}

export function Hero() {
  const { t } = useLang();

  return (
    <>
      <div className="hero">
        <div className="hero-text">
          <div className="status">
            <span className="dot" aria-hidden="true" />
            <span>{t(hero.status)}</span>
          </div>
          <AnimatedName />
          <p className="role">{t(hero.role)}</p>
          <p className="pitch">{t(hero.pitch)}</p>
          <div className="actions">
            <a className="btn primary" href="#contact">
              <MailIcon />
              {t(hero.contactCta)}
            </a>
            <a className="btn" href="#work">{t(hero.workCta)}</a>
            <a className="btn" href={LINKEDIN} target="_blank" rel="noopener">
              <LinkedInIcon />
              LinkedIn
            </a>
          </div>
        </div>
        <Pipeline />
      </div>

      <div className="figures">
        {figures.map((f) => (
          <div key={f.label.en}>
            <b><CountUp value={f.value} /></b>
            <span>{t(f.label)}</span>
          </div>
        ))}
      </div>
    </>
  );
}
