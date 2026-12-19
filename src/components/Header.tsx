import { useCallback, useRef, useState } from 'react';
import { nav, type Lang } from '../content';
import { useLang } from '../lang';
import { useScroll } from '../motion';

const langs: Lang[] = ['fr', 'en'];
const links = ['expertise', 'work', 'path', 'skills', 'contact'] as const;

export function Header() {
  const { lang, setLang, t } = useLang();
  const progress = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState('');

  useScroll(
    useCallback(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const read = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      progress.current?.style.setProperty('--read', String(read));

      const sections = [...document.querySelectorAll('section.block')];
      const passed = sections.filter((s) => s.getBoundingClientRect().top < window.innerHeight * 0.4);
      setActive((read > 0.99 ? sections : passed).at(-1)?.id ?? '');
    }, []),
  );

  return (
    <header className="top">
      <div className="wrap">
        <a className="mark" href="#top">Salah Zirari</a>
        <nav aria-label="Sections">
          {links.map((id) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{t(nav[id])}</a>
          ))}
        </nav>
        <div className="lang" role="group" aria-label="Langue / Language">
          {langs.map((l) => (
            <button key={l} type="button" id={`lang-${l}`} aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      <div className="progress" ref={progress} aria-hidden="true" />
    </header>
  );
}
