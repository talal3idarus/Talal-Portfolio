import { motion } from 'framer-motion';
import Reveal from './Reveal';
import Words, { wordsInView } from './Words';
import Pattern from './Pattern';
import { personalInfo, socialLinks } from '../constants/socials';

export default function Contact() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative isolate scroll-mt-16 border-t border-line">
      <Pattern seed={4} />
      <div className="wrap pb-10 pt-20 md:pt-28">
        <Reveal>
          <motion.h2 id="contact-title" {...wordsInView} className="text-h2 font-medium">
            <Words text="Let's" />{' '}
            <em className="font-serif text-[1.08em] font-normal italic text-accent"><Words text="talk" delay={0.07} /></em>
          </motion.h2>
          <p className="mt-6 max-w-[48ch] text-lg text-muted">
            Have a role, a project or a research idea? Email is the fastest way to reach me.
          </p>
          <a href={`mailto:${personalInfo.email}`} className="mt-10 inline-block break-all text-mail font-medium text-ink transition-colors duration-200 hover:text-accent">
            {personalInfo.email}
          </a>
        </Reveal>

        <div className="mt-20 flex flex-col gap-6 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {socialLinks.map((s) => (
              <li key={s.platform}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="link">{s.platform}</a>
              </li>
            ))}
          </ul>
          <p>© {new Date().getFullYear()} {personalInfo.name}. {personalInfo.location}.</p>
          <a href="#top" className="link">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
