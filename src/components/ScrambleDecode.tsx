import { useEffect, useRef, useState } from 'react';
import { onceVisible, prefersReducedMotion } from './reducedMotion';

const GLYPHS = '!<>-_/[]{}=+*^?#%&01';

/** #3 Scramble decode: symbols appear ~30ms apart, swap every 45ms, lock left to right. Runs once in view. */
export default function ScrambleDecode({ text, id }: { text: string; id?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [shown, setShown] = useState(text);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let timer: number;
    const stop = onceVisible(el, () => {
      const start = performance.now();
      const frame = () => {
        const t = performance.now() - start;
        let out = '';
        let done = true;
        for (let i = 0; i < text.length; i++) {
          if (text[i] === ' ' || t >= 260 + i * 55) out += text[i];
          else if (t < i * 30) { out += ' '; done = false; }
          else { out += GLYPHS[(Math.random() * GLYPHS.length) | 0]; done = false; }
        }
        setShown(out);
        if (!done) timer = window.setTimeout(frame, 45);
      };
      frame();
    });
    return () => { stop(); window.clearTimeout(timer); };
  }, [text]);

  return (
    <h1 ref={ref} id={id} className="page-title" aria-label={text} tabIndex={-1}>
      <span aria-hidden="true">{shown}</span>
    </h1>
  );
}
