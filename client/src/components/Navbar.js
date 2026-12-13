import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../constants/socials';
import ViewCount from './ViewCount';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ intro = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const solid = scrolled || open;

  return (
    <motion.header
      initial={intro ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: 1.4 }}
      className={`fixed inset-x-0 top-0 z-50 h-16 border-b transition-colors duration-200 ${solid ? 'border-line bg-bg' : 'border-transparent bg-transparent'}`}>
      <nav aria-label="Primary" className="wrap flex h-full items-center justify-between">
        <div className="whitespace-nowrap text-sm">
          <a href="#top" className="text-sm font-medium text-ink transition-colors duration-200 hover:text-accent">
            {personalInfo.name}
          </a>
          <ViewCount />
        </div>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className="text-sm text-muted transition-colors duration-200 hover:text-ink">{label}</a>
            </li>
          ))}
          <li>
            <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-ink transition-colors duration-200 hover:text-accent">
              CV
            </a>
          </li>
        </ul>

        <button
          ref={menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="w-14 text-right text-sm font-medium text-ink transition-colors duration-200 hover:text-accent md:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>

        {open && (
          <ul id="mobile-menu" className="absolute inset-x-0 top-16 border-b border-line bg-bg px-6 pb-6 pt-2 md:hidden">
            {links.map(({ label, href }) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className="block py-3 text-2xl font-medium text-ink transition-colors duration-200 hover:text-accent">
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="block py-3 text-2xl font-medium text-ink transition-colors duration-200 hover:text-accent">
                CV
              </a>
            </li>
          </ul>
        )}
      </nav>
    </motion.header>
  );
}
