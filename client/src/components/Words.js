import { Fragment } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const word = {
  hidden: { y: '140%' },
  shown: (delay) => ({ y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay } }),
};

// Spread on the motion element that wraps <Words>: plays once when it enters view.
export const wordsInView = { initial: 'hidden', whileInView: 'shown', viewport: { once: true, amount: 0.6 } };

// The parent is observed, not the words: a clipped word never counts as in view.
export default function Words({ text, delay = 0 }) {
  const reduce = useReducedMotion();
  if (reduce) return text;
  return text.split(' ').map((w, i) => (
    <Fragment key={i}>
      {i > 0 ? ' ' : null}
      <span className="inline-block [clip-path:inset(-0.1em_-0.15em_-0.2em)]">
        <motion.span className="inline-block" variants={word} custom={delay + i * 0.07}>{w}</motion.span>
      </span>
    </Fragment>
  ));
}
