import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './reducedMotion';

/** #13 RGB glitch: 2px red/cyan split at rest (CSS), a ~400ms burst every 3–7s. */
export default function RgbGlitchText({ lines, id }: { lines: string[]; id?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let timer: number;
    const burst = () => {
      el.classList.remove('is-glitching');
      void el.offsetWidth;
      el.classList.add('is-glitching');
      window.setTimeout(() => el.classList.remove('is-glitching'), 420);
      timer = window.setTimeout(burst, 3200 + Math.random() * 3800);
    };
    timer = window.setTimeout(burst, 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <h1 ref={ref} id={id} className="glitch" data-text={lines.join('\n')} aria-label={lines.join(' ')}>
      {lines.map((line, i) => (
        <span key={i} aria-hidden="true">
          {line}
          {i < lines.length - 1 && <br />}
        </span>
      ))}
    </h1>
  );
}
