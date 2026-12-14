import { useEffect, useState } from 'react';
import { prefersReducedMotion } from './reducedMotion';

/** #2 Typewriter: 40–60ms per letter, ~150ms after punctuation. Width is reserved up front
    (untyped letters render invisible) and the caret only blinks once typing is done. */
export default function TypewriterText({ text, className }: { text: string; className?: string }) {
  const [count, setCount] = useState<number | null>(null); // null = server render / reduced motion

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let i = 0;
    let timer: number;
    const step = () => {
      setCount(i);
      if (i >= text.length) return;
      const ch = text[i++];
      timer = window.setTimeout(step, /[/.,]/.test(ch) ? 150 : 40 + Math.random() * 20);
    };
    step();
    return () => window.clearTimeout(timer);
  }, [text]);

  if (count === null) return <p className={className}>{text}</p>;

  const done = count >= text.length;
  return (
    <p className={className} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <span aria-hidden="true" className={`tw-caret${done ? ' blink' : ''}`} />
      <span aria-hidden="true" className="tw-ghost">{text.slice(count)}</span>
    </p>
  );
}
