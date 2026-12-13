import { motion, useReducedMotion } from 'framer-motion';

const hidden = { opacity: 0, y: 24, scale: 0.98 };
const sides = { left: { opacity: 0, x: -40 }, right: { opacity: 0, x: 40 } };
const shown = { opacity: 1, x: 0, y: 0, scale: 1 };

// Stagger is capped so items deep in a long list do not wait noticeably.
export default function Reveal({ as = 'div', index = 0, from, children, ...rest }) {
  const reduce = useReducedMotion();
  const Component = motion[as];
  return (
    <Component
      initial={reduce ? false : sides[from] || hidden}
      whileInView={shown}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: Math.min(index, 6) * 0.06 }}
      {...rest}
    >
      {children}
    </Component>
  );
}
