import { useRef, useState } from 'react';
import type { Achievement } from '../data/portfolio';
import { play } from '../utils/sfx';
import OdometerNumber from './OdometerNumber';

interface Education { cgpa: string; cgpaLabel: string; title: string; detail: string }

/** Education with odometer CGPAs + achievements. [ VIEW CERT ↗ ] renders only when certificateUrl is set. */
export default function TrophiesBoard({ education, achievements }: { education: Education[]; achievements: Achievement[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [cert, setCert] = useState<Achievement | null>(null);

  const open = (a: Achievement, btn: HTMLButtonElement) => {
    opener.current = btn;
    setCert(a);
    play('select');
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const isPdf = cert?.certificateUrl?.toLowerCase().endsWith('.pdf');

  return (
    <div className="trophy-grid">
      <section className="panel" aria-labelledby="edu-title">
        <h2 id="edu-title" className="panel-title">EDUCATION</h2>
        {education.map((e) => (
          <div key={e.title} className="edu">
            <p className="edu-score">
              <span><OdometerNumber value={e.cgpa} label={`CGPA ${e.cgpa}`} /></span>
              <small>{e.cgpaLabel}</small>
            </p>
            <div><h3 className="edu-title">{e.title}</h3><p>{e.detail}</p></div>
          </div>
        ))}
      </section>

      <section className="panel" aria-labelledby="ach-title">
        <h2 id="ach-title" className="panel-title">ACHIEVEMENTS</h2>
        <ul className="achievements">
          {achievements.map((a) => (
            <li key={a.title}>
              <span className="ach-icon" aria-hidden="true">★</span>
              <div><h3 className="edu-title">{a.title}</h3><p>{a.detail}</p></div>
              {a.certificateUrl && (
                <button className="btn cert-btn" type="button" aria-label={`View certificate: ${a.title}`} onClick={(e) => open(a, e.currentTarget)}>
                  [ VIEW CERT ↗ ]
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>

      <dialog
        ref={dialog}
        className="modal modal--cert"
        aria-labelledby="cert-title"
        onClose={() => { play('back'); opener.current?.focus(); }}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        {cert?.certificateUrl && (
          <div className="modal-inner">
            <div className="modal-top">
              <h2 id="cert-title" className="modal-h">// {cert.title.toUpperCase()}</h2>
              <button className="modal-x" type="button" aria-label="Close certificate" onClick={close}>[ ESC / X ]</button>
            </div>
            <div className="cert-stage">
              {isPdf
                ? <iframe src={cert.certificateUrl} title={`${cert.title} certificate`} />
                : <img src={cert.certificateUrl} alt={`${cert.title} certificate`} />}
            </div>
            <div className="modal-actions">
              <a className="btn btn--primary" href={cert.certificateUrl} target="_blank" rel="noopener noreferrer">[ OPEN FULL SIZE ↗ ]</a>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
