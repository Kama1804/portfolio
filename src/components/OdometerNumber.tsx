import { useEffect, useRef, useState } from 'react';
import { onceVisible, prefersReducedMotion } from './reducedMotion';

/** #9 Odometer: each digit rolls in its own column; right columns spin extra turns
    and land 70ms later. Non-digits (".", "%") stay still. Runs once in view. */
export default function OdometerNumber({ value, label }: { value: string; label?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    return onceVisible(el, () => setRolling(true));
  }, []);

  useEffect(() => {
    if (!rolling || !ref.current) return;
    ref.current.querySelectorAll<HTMLElement>('.odo-strip').forEach((strip, col) => {
      const total = Number(strip.dataset.total);
      strip.animate(
        [{ transform: 'translateY(0)' }, { transform: `translateY(-${total}em)` }],
        { duration: 800 + col * 70, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' }
      );
    });
  }, [rolling]);

  let col = 0;
  return (
    <span ref={ref}>
      <span className="sr-only">{label ?? value}</span>
      {!rolling ? (
        <span aria-hidden="true">{value}</span>
      ) : (
        <span className="odo" aria-hidden="true">
          {[...value].map((ch, i) => {
            if (!/\d/.test(ch)) return <span key={i}>{ch}</span>;
            const total = (col++ + 1) * 10 + Number(ch);
            return (
              <span key={i} className="odo-col">
                <span className="odo-strip" data-total={total}>
                  {Array.from({ length: total + 1 }, (_, n) => <span key={n}>{n % 10}</span>)}
                </span>
              </span>
            );
          })}
        </span>
      )}
    </span>
  );
}
