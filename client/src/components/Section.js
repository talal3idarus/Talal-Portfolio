import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Words, { wordsInView } from './Words';
import Pattern from './Pattern';

export default function Section({ id, title, em, emClass = 'text-teal', pattern = 0, children }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [24, -24]);
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative isolate scroll-mt-16 border-t border-line">
      <Pattern seed={pattern} />
      <div className="wrap py-20 md:py-28">
        <motion.h2 ref={ref} id={`${id}-title`} {...wordsInView} style={reduce ? undefined : { y }} className="mb-12 text-h2 font-medium md:mb-16">
          <Words text={title} />{' '}
          <em className={`font-serif text-[1.08em] font-normal italic ${emClass}`}><Words text={em} delay={title.split(' ').length * 0.07} /></em>
        </motion.h2>
        {children}
      </div>
    </section>
  );
}
