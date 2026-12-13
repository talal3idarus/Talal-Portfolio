import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function Band({ items, reverse = false }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], reverse ? ['-40vw', '0vw'] : ['0vw', '-40vw']);
  const phrase = `${items.join(' · ')} · `;
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none select-none overflow-hidden border-t border-line py-8 md:py-12">
      <motion.p style={reduce ? undefined : { x }} className="outline-type w-max whitespace-nowrap text-band font-semibold uppercase">
        {phrase.repeat(3)}
      </motion.p>
    </div>
  );
}
