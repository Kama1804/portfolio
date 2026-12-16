import { useEffect, useRef, useState } from 'react';
import type { Project } from '../data/portfolio';
import { play } from '../utils/sfx';
import OdometerNumber from './OdometerNumber';

/** 3-column mission grid + Mission Briefing modal. The modal image renders only if project.image exists. */
export default function ProjectsBoard({ projects }: { projects: Project[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [current, setCurrent] = useState<Project | null>(null);

  const open = (p: Project, btn: HTMLButtonElement) => {
    opener.current = btn;
    setCurrent(p);
    play('select');
    dialog.current?.showModal();
    dialog.current?.querySelector('.modal-inner')?.scrollTo(0, 0);
  };
  const close = () => dialog.current?.close();

  // Deep link from the Loadout page: /projects#<id> opens that briefing.
  useEffect(() => {
    const p = projects.find((x) => x.id === location.hash.slice(1));
    const btn = document.querySelector<HTMLButtonElement>(`[data-mission="${p?.id}"]`);
    if (p && btn) {
      btn.scrollIntoView({ block: 'center' });
      open(p, btn);
      history.replaceState(null, '', location.pathname);
    }
  }, []);

  return (
    <>
      <div className="mission-grid">
        {projects.map((p) => (
          <article key={p.id} className="mission-card">
            <button className="mission-open" type="button" data-mission={p.id} aria-label={`Open briefing: ${p.cardTitle}`} onClick={(e) => open(p, e.currentTarget)}>
              {p.image && <div className="mission-shot"><img src={p.image} alt="" loading="lazy" /></div>}
              <div className="mission-body">
                <span className="mission-idx">{p.index} · {p.category}</span>
                <h2 className="mission-title">{p.cardTitle}</h2>
                <p>{p.summary}</p>
                <ul className="tags">{p.cardTags.map((t) => <li key={t}>{t}</li>)}</ul>
                <span className="mission-cta">[ OPEN BRIEFING ]</span>
              </div>
            </button>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="modal brackets"
        aria-labelledby="dialog-title"
        onClose={() => { play('back'); opener.current?.focus(); }}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        {current && (
          <div className="modal-inner" key={current.id}>
            <div className="modal-top">
              <div>
                <p className="kicker">MISSION BRIEFING</p>
                <h2 id="dialog-title">{current.title}</h2>
                <p className="modal-sub">{current.subtitle}</p>
              </div>
              <button className="modal-x" type="button" aria-label="Close briefing" onClick={close}>[ ESC / X ]</button>
            </div>

            {current.image && (
              <figure className="modal-shot"><img src={current.image} alt={`${current.title} preview`} /></figure>
            )}

            {current.metrics?.length ? (
              <div className="metrics">
                {current.metrics.map((m) => (
                  <div key={m.label} className="metric">
                    <strong><OdometerNumber value={m.value} label={`${m.value} ${m.label}`} /></strong>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>
            ) : null}

            <h3 className="modal-h">// CHALLENGES &amp; SOLUTIONS</h3>
            <ol className="challenges">
              {current.challenges.map((c) => (
                <li key={c.title}><strong>{c.title}</strong><span>{c.detail}</span></li>
              ))}
            </ol>

            <h3 className="modal-h">// OUTCOME</h3>
            <p>{current.outcome}</p>
            {current.note && <p className="modal-note">{current.note}</p>}

            <div className="modal-bottom">
              <ul className="tags">{current.tech.map((t) => <li key={t}>{t.toUpperCase()}</li>)}</ul>
              <div className="modal-actions">
                {current.repo && (
                  <a className="btn btn--primary" href={current.repo} target="_blank" rel="noopener noreferrer">[ ★ VIEW GITHUB REPO ↗ ]</a>
                )}
                {current.demo && (
                  <a className="btn" href={current.demo} target="_blank" rel="noopener noreferrer">[ ▶ LIVE DEMO ↗ ]</a>
                )}
                <button className="btn" type="button" onClick={close}>[ CLOSE ]</button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
