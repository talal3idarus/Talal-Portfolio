import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

// Hand-drawn line glyphs on a 24x24 grid, not official brand logos.
const GLYPHS = [
  // React
  <>
    <ellipse cx="12" cy="12" rx="10" ry="4" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    <circle cx="12" cy="12" r="1.5" />
  </>,
  // Node.js
  <>
    <path d="M12 2l8.66 5v10L12 22l-8.66-5V7z" />
    <path d="M9 15V9l6 6V9" />
  </>,
  // Flutter
  <>
    <path d="M14 2 4 12l3 3L20 2z" />
    <path d="M14 11l-6 6 6 5h6l-5.5-5.5L20 11z" />
  </>,
  // Firebase
  <path d="M12 2c1 3.5 5 5.5 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.5 1 2.3 2 2.8C11 8 11 5 12 2z" />,
  // Python
  <>
    <path d="M11.9 2C9.4 2 8 3 8 5v2.5h4.2v.8H5.6C3.6 8.3 2.2 9.7 2.2 12s1.2 3.7 3.2 3.7h2.1v-2.6c0-1.7 1.3-3 3-3h3.9c1.4 0 2.5-1.1 2.5-2.5V5c0-1.8-1.6-3-4-3z" />
    <path d="M11.9 2C9.4 2 8 3 8 5v2.5h4.2v.8H5.6C3.6 8.3 2.2 9.7 2.2 12s1.2 3.7 3.2 3.7h2.1v-2.6c0-1.7 1.3-3 3-3h3.9c1.4 0 2.5-1.1 2.5-2.5V5c0-1.8-1.6-3-4-3z" transform="rotate(180 12 12)" />
    <path d="M10 4.8h.01M14 19.2h.01" />
  </>,
  // MongoDB
  <>
    <path d="M12 2c3 3.5 5 7 5 11a5 5 0 0 1-5 5.5A5 5 0 0 1 7 13c0-4 2-7.5 5-11z" />
    <path d="M12 9v13" />
  </>,
  // Next.js
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M9 16V8l7.5 9.5" />
    <path d="M15 8v5" />
  </>,
  // Tailwind CSS
  <>
    <path d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.2-1.2-2.5-2.6-5.5-2.6z" />
    <path d="M6 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C10.3 13.4 9 12 6 12z" />
  </>,
  // </>
  <>
    <path d="M8 7l-5 5 5 5" />
    <path d="M16 7l5 5-5 5" />
    <path d="M14 4l-4 16" />
  </>,
  // { }
  <>
    <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1" />
    <path d="M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
  </>,
];

// x and y are percentages of the section. `wide` slots are hidden below 768px.
const SLOTS = [
  { x: 6, y: 6, big: true, depth: 0, rotate: -12 },
  { x: 78, y: 4, big: false, depth: 1, rotate: 10 },
  { x: 58, y: 24, big: true, depth: 2, rotate: 8, wide: true },
  { x: 82, y: 38, big: true, depth: 0, rotate: -8 },
  { x: 30, y: 46, big: false, depth: 1, rotate: 14, wide: true },
  { x: 4, y: 64, big: false, depth: 2, rotate: -6 },
  { x: 66, y: 72, big: true, depth: 1, rotate: 12, wide: true },
  { x: 40, y: 88, big: false, depth: 0, rotate: -10, wide: true },
];

// Vertical drift in px per depth while the section crosses the viewport.
const DRIFT = [[-50, 50], [-110, 110], [60, -60]];

export default function Pattern({ seed = 0 }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y0 = useTransform(scrollYProgress, [0, 1], DRIFT[0]);
  const y1 = useTransform(scrollYProgress, [0, 1], DRIFT[1]);
  const y2 = useTransform(scrollYProgress, [0, 1], DRIFT[2]);
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {[y0, y1, y2].map((y, depth) => (
        <motion.div key={depth} style={reduce ? undefined : { y }} className="absolute inset-0">
          {SLOTS.map((slot, i) => (slot.depth === depth ? (
            <svg
              key={i}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ [seed % 2 ? 'right' : 'left']: `${slot.x}%`, top: `${slot.y}%`, transform: `rotate(${slot.rotate}deg)` }}
              className={`absolute overflow-visible text-ink opacity-[0.06] ${slot.big ? 'h-16 w-16 md:h-32 md:w-32' : 'h-12 w-12 md:h-20 md:w-20'} ${slot.wide ? 'hidden md:block' : ''}`}
            >
              {GLYPHS[(seed * 3 + i) % GLYPHS.length]}
            </svg>
          ) : null))}
        </motion.div>
      ))}
    </div>
  );
}
