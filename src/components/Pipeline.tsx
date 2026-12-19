import { useEffect, useState } from 'react';
import { pipeline } from '../content';
import { useLang } from '../lang';
import { prefersReducedMotion, trackPointer } from '../motion';

const STEP = 850;
const { stages } = pipeline;

/** Runs once on load, then stays finished until replayed. */
export function Pipeline() {
  const { t } = useLang();
  const [current, setCurrent] = useState(() => (prefersReducedMotion() ? stages.length : 0));
  const done = current >= stages.length;

  useEffect(() => {
    if (done) return;
    const id = setTimeout(() => setCurrent((c) => c + 1), STEP);
    return () => clearTimeout(id);
  }, [current, done]);

  const stateOf = (i: number) => (i < current ? 'done' : i === current ? 'running' : 'todo');

  return (
    <div className="pipeline" onPointerMove={trackPointer}>
      <div className="pipeline-head">
        <h2>{t(pipeline.title)}</h2>
        <span className={done ? 'pill live' : 'pill'}>{t(done ? pipeline.live : pipeline.running)}</span>
      </div>
      <ol className="stages">
        {stages.map((s, i) => (
          <li key={s.en} data-state={stateOf(i)}>
            <svg viewBox="0 0 22 22" aria-hidden="true">
              <circle className="ring" cx="11" cy="11" r="9.25" />
              <path className="tick" d="M7 11.3l2.8 2.8L15.2 8.4" />
            </svg>
            <strong>{t(s)}</strong>
          </li>
        ))}
      </ol>
      <button className="replay" type="button" disabled={!done} onClick={() => setCurrent(0)}>
        {t(pipeline.replay)}
      </button>
    </div>
  );
}
