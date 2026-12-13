import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

const STEP_MS = 28;

export default function TypeOnce({ text, delay = 0 }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const mountedAt = useRef(performance.now());
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);
  const shown = reduce ? text.length : count;
  const done = shown >= text.length;

  useEffect(() => {
    if (done || !inView) return undefined;
    let interval;
    const wait = Math.max(0, mountedAt.current + delay * 1000 - performance.now());
    const timeout = setTimeout(() => {
      interval = setInterval(() => setCount((c) => c + 1), STEP_MS);
    }, wait);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [done, inView, delay]);

  return (
    <span ref={ref}>
      <span className={shown > 0 && !done ? '-mr-0.5 border-r-2 border-ink' : ''}>{text.slice(0, shown)}</span>
      <span className="opacity-0">{text.slice(shown)}</span>
    </span>
  );
}
