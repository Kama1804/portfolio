import { useState } from 'react';
import type { MissionRef } from '../data/portfolio';
import { play } from '../utils/sfx';

interface Crate { title: string; items: { name: string; missions: MissionRef[] }[] }

/** Loadout crates. Selecting an item shows which missions it was used in, with links to their briefings. */
export default function LoadoutBoard({ crates }: { crates: Crate[] }) {
  const [sel, setSel] = useState<string | null>(null);

  const pick = (name: string) => {
    play('move');
    setSel((s) => (s === name ? null : name));
  };

  return (
    <div className="crate-grid">
      {crates.map((crate, i) => {
        const item = crate.items.find((it) => it.name === sel);
        return (
          <article key={crate.title} className="crate">
            <h2><span className="crate-idx">[0{i + 1}]</span> {crate.title}</h2>
            <ul className="tags">
              {crate.items.map((it) => (
                <li key={it.name}>
                  <button
                    type="button"
                    className={`skill${it.missions.length ? ' is-field' : ''}`}
                    aria-pressed={sel === it.name}
                    onClick={() => pick(it.name)}
                  >
                    {it.name}
                    {it.missions.length > 0 && <span className="sr-only"> (used in {it.missions.length} mission{it.missions.length > 1 ? 's' : ''})</span>}
                  </button>
                </li>
              ))}
            </ul>
            <div aria-live="polite">
              {item && (
                <div className="readout">
                  <p className="readout-head">
                    &gt; {item.name} //{' '}
                    {item.missions.length
                      ? `FIELD-TESTED IN ${item.missions.length} MISSION${item.missions.length > 1 ? 'S' : ''}`
                      : 'IN THE KIT · NO PUBLISHED MISSION YET'}
                  </p>
                  {item.missions.length > 0 && (
                    <ul className="readout-list">
                      {item.missions.map((m) => (
                        <li key={m.id}>
                          <a href={`/projects#${m.id}`}><span>{m.index}</span> {m.title} <span aria-hidden="true">→</span></a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
