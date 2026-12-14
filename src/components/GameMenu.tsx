import { useEffect, useRef, useState } from 'react';
import type { Stage } from '../data/portfolio';
import { play } from '../utils/sfx';

/** Main menu: ↑/↓ or hover moves the selection, Enter/click opens it, the monitor previews it. */
export default function GameMenu({ stages }: { stages: Stage[] }) {
  const [active, setActive] = useState(0);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);

  const select = (i: number, focus = false) => {
    const next = (i + stages.length) % stages.length;
    if (next !== active) play(stages[next].locked ? 'locked' : 'move');
    setActive(next);
    if (focus) links.current[next]?.focus({ preventScroll: true });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]')) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        select(active + (e.key === 'ArrowDown' ? 1 : -1), true);
      } else if (e.key === 'Enter') {
        const tag = (document.activeElement as HTMLElement | null)?.tagName;
        if (tag !== 'A' && tag !== 'BUTTON') links.current[active]?.click();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const p = stages[active].preview;
  const locked = stages[active].locked;

  return (
    <>
      <nav className="menu" aria-label="Main menu">
        <ol>
          {stages.map((s, i) => (
            <li key={s.key}>
              <a
                ref={(el) => { links.current[i] = el; }}
                href={s.href}
                className={`menu-item${s.locked ? ' is-locked' : ''}${i === active ? ' is-active' : ''}`}
                onMouseEnter={() => select(i)}
                onFocus={() => select(i)}
                onClick={() => play('select')}
              >
                <span className="mi-cursor" aria-hidden="true">▶</span>
                <span className="mi-idx">{s.idx}</span>
                <span className="mi-label">{s.label}</span>
                {s.locked ? <span className="tag-locked">[LOCKED]</span> : <span className="mi-meta">{s.meta}</span>}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <aside className="monitor brackets" aria-label="Stage preview">
        <div className="monitor-bar"><span>STAGE PREVIEW</span><span className="monitor-rec">● LIVE</span></div>
        <div key={stages[active].key} className={`preview${locked ? ' preview--hazard' : ''}`}>
          {locked && <div className="hazard-stripe" aria-hidden="true" />}
          {p.image && (
            <div className="preview-shot">
              <img src={p.image} alt="" style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined} />
            </div>
          )}
          {p.tags && (
            <div className="preview-crate">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
          )}
          {p.big && (
            <div className="preview-big">
              <span className={`big-num${p.big.length > 6 ? ' big-num--sm' : ''}`}>{p.big}</span>
              {p.bigCaption && <span className="big-cap">{p.bigCaption}</span>}
            </div>
          )}
          <p className="preview-title">{p.title}</p>
          <dl className="preview-stats">
            {p.stats.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd className={v === 'OPEN TO WORK' ? 'ok' : undefined}>{v}</dd></div>
            ))}
          </dl>
        </div>
        <p className="monitor-cta">[ PRESS ENTER TO START ]</p>
      </aside>
    </>
  );
}
