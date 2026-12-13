import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { personalInfo, socialLinks, stats } from '../constants/socials';
import { projects } from '../constants/projects';
import PortraitHero from '../assets/profile/portrait-hero.jpg';
import Words from './Words';
import TypeOnce from './TypeOnce';

// Same geometry as lucide-react's ArrowUpRight (the package is declared but not installed).
function ArrowUpRight({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

export const INTRO_KEY = 'intro-seen';
const SOLO_MS = 900; // portrait fade-in plus progress line
const RELEASE_MS = 1900; // portrait has landed and the tiles are in
const LAND = { duration: 0.7, ease: [0.65, 0, 0.35, 1] };
// Tiles start popping in while the portrait is landing.
const TILE_START = { intro: 1.1, normal: 0.1 };

function Tile({ as = 'div', index, start, still = false, innerRef, className = '', children, ...rest }) {
  const reduce = useReducedMotion();
  const Component = motion[as];
  return (
    <Component
      ref={innerRef}
      initial={reduce || still ? false : { opacity: 0, scale: 0.94, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay: start + index * 0.07 }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
}

function PortraitImage() {
  return (
    <img
      src={PortraitHero}
      alt={`Portrait of ${personalInfo.name}`}
      width="1080"
      height="1080"
      className="h-full w-full object-cover object-[center_30%]"
    />
  );
}

// Same frame in both places: the intro hands this element to the tile via layoutId,
// and borderRadius is a style so framer-motion keeps the corners true while scaling.
function PortraitFrame({ className = '', ...rest }) {
  return (
    <motion.div
      layoutId="portrait"
      style={{ borderRadius: 20 }}
      className={`overflow-hidden border border-tile-line bg-tile ${className}`}
      {...rest}
    >
      <PortraitImage />
    </motion.div>
  );
}

const PIN_QUERY = '(min-width: 1024px) and (min-height: 700px)';

export default function Hero({ intro = false }) {
  const [solo, setSolo] = useState(intro);
  const [overlayDone, setOverlayDone] = useState(!intro);
  const [soloSize, setSoloSize] = useState(null);
  const slotRef = useRef(null);
  const start = intro ? TILE_START.intro : TILE_START.normal;
  const reduce = useReducedMotion();
  const heroRef = useRef(null);
  // Plain scrollY over the hero's height: a useScroll target would track the pinned (sticky) box and never progress.
  const { scrollY } = useScroll();
  // Pin only where the bento is exactly one screen (index.css: lg and 700px tall); shorter desktops would hide its bottom.
  const pinned = () => window.matchMedia(PIN_QUERY).matches;
  const progress = useTransform(scrollY, (y) => {
    const h = heroRef.current ? heroRef.current.offsetHeight : 1;
    // On phones the hero is several screens tall, so only its last screen fades; earlier tiles stay readable.
    const from = pinned() ? 0 : Math.max(h - window.innerHeight, 0);
    return Math.min(Math.max((y - from) / (h - from || 1), 0), 1);
  });
  const scale = useTransform(progress, (p) => 1 - p * (pinned() ? 0.06 : 0.03));
  const opacity = useTransform(progress, (p) => 1 - p * (pinned() ? 0.65 : 0.5));
  // Once the page fully covers the pinned hero, keep its links out of the Tab order so focus never lands unseen.
  const visibility = useTransform(progress, (p) => (p >= 1 && pinned() ? 'hidden' : 'visible'));

  // Size the solo portrait to the slot's aspect so the hand-off is a pure move + uniform scale.
  useLayoutEffect(() => {
    if (!intro) return;
    const slot = slotRef.current.getBoundingClientRect();
    const width = window.innerWidth < 640 ? 200 : 260;
    setSoloSize({ width, height: Math.round((width * slot.height) / slot.width) });
  }, [intro]);

  useEffect(() => {
    if (!intro) return undefined;
    try {
      window.sessionStorage.setItem(INTRO_KEY, '1');
    } catch (error) {
      // Storage blocked: the intro simply plays again next load.
    }
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    const land = setTimeout(() => setSolo(false), SOLO_MS);
    const release = setTimeout(() => {
      root.style.overflow = '';
      setOverlayDone(true);
    }, RELEASE_MS);
    return () => {
      clearTimeout(land);
      clearTimeout(release);
      root.style.overflow = '';
    };
  }, [intro]);

  return (
    <section ref={heroRef} aria-labelledby="hero-title" className={`gutter ${reduce ? '' : '[@media(min-width:1024px)_and_(min-height:700px)]:sticky [@media(min-width:1024px)_and_(min-height:700px)]:top-0'} pb-3 pt-[76px] min-[1440px]:pb-4 min-[1440px]:pt-20`}>
      {!overlayDone && (
        <>
          <motion.div
            aria-hidden="true"
            className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-ink/30"
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: solo ? 1 : 0 }}
            transition={{ scaleX: { duration: 0.7, delay: 0.15, ease: 'linear' }, opacity: { duration: 0.3 } }}
          />
          {solo && soloSize && (
            <div className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center">
              <PortraitFrame
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ opacity: { duration: 0.3, ease: 'easeOut' } }}
                className="shrink-0"
                style={{ borderRadius: 20, width: soloSize.width, height: soloSize.height }}
              />
            </div>
          )}
        </>
      )}
      <motion.div style={reduce ? undefined : { scale, opacity, visibility }} className="bento">
        <Tile index={0} start={start} className="tile area-name flex flex-col justify-between gap-16 lg:gap-2">
          <p className="label">{personalInfo.title} · {personalInfo.location}</p>
          <div className="[container-type:inline-size]">
            {/* Sized to the tile's width (cqi) so the name fills the line; the vh cap keeps short screens on one page */}
            <motion.h1 id="hero-title" initial="hidden" animate="shown" className="text-bento font-semibold [font-size:min(19.3cqi,calc(14vh-50px))]">
              <span className="block whitespace-nowrap"><Words text={personalInfo.firstName} delay={start + 0.3} /></span>{' '}
              {/* 1.39em makes the serif surname measure the same width as the first name above it */}
              <span className="block whitespace-nowrap font-serif text-[1.39em] font-normal italic leading-[0.95]"><Words text={personalInfo.lastName} delay={start + 0.44} /></span>
            </motion.h1>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: start + 0.6 }}
              className="mt-6 max-w-[40ch] text-lg leading-snug text-muted lg:mt-[clamp(0.5rem,calc(4vh-1.25rem),2rem)] lg:text-[clamp(0.9375rem,min(1.3vw,2.4vh),1.375rem)]">
              I build{' '}
              <em className="font-serif text-[1.12em] italic text-accent">production web and mobile products</em>{' '}
              for the Omani market, from React and TypeScript front ends to Node.js services and the data layers behind them.
            </motion.p>
          </div>
        </Tile>

        <Tile
          index={1}
          start={start}
          still={intro}
          innerRef={slotRef}
          className="area-photo relative aspect-[4/5] max-h-[420px] w-full sm:max-h-none lg:aspect-auto"
        >
          {!solo && <PortraitFrame transition={{ layout: LAND }} className="absolute inset-0 z-10" />}
        </Tile>

        <Tile index={2} start={start} className="tile area-about flex flex-col justify-between gap-10">
          <p className="label">Now</p>
          <div>
            <p className="text-2xl font-medium leading-tight tracking-tight text-ink lg:text-[clamp(1.5rem,min(2.1vw,3.8vh),2.5rem)]"><TypeOnce text={personalInfo.now} delay={start + 0.7} /></p>
            <p className="mt-3 hidden text-sm text-muted [@media(min-width:1024px)_and_(min-height:800px)]:block">{personalInfo.focus}</p>
            <p className="mt-5 text-sm text-muted [@media(min-width:1024px)_and_(min-height:860px)]:hidden">{personalInfo.highlights.join(' · ')}</p>
            <dl className="mt-5 hidden grid-cols-3 gap-4 border-t border-tile-line pt-4 [@media(min-width:1024px)_and_(min-height:860px)]:grid">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-xs text-faint">{s.label}</dt>
                  <dd className="text-2xl font-medium tabular-nums text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Tile>

        <Tile
          as="a"
          index={3}
          start={start}
          href={`mailto:${personalInfo.email}`}
          className="area-talk flex min-h-[220px] flex-col justify-between gap-10 rounded-[20px] bg-accent p-6 text-bg transition-colors duration-200 hover:bg-accent-hover xl:p-8"
        >
          <span className="flex items-start justify-between gap-4">
            <span className="text-sm font-medium">Have a role or a project?</span>
            <ArrowUpRight className="h-7 w-7 shrink-0" />
          </span>
          <span>
            <span className="block text-talk font-medium">
              Let&apos;s <em className="font-serif text-[1.08em] font-normal italic">talk</em>
            </span>
            <span className="mt-5 hidden flex-wrap gap-x-6 gap-y-1 border-t border-bg/25 pt-4 text-sm font-medium [@media(min-width:1024px)_and_(min-height:700px)]:flex">
              <span>{personalInfo.email}</span>
              <span>{personalInfo.location}</span>
            </span>
          </span>
        </Tile>

        <Tile index={4} start={start} className="tile area-work flex flex-col justify-between gap-8">
          <p className="label">Selected work</p>
          <ol>
            {projects.map((p, i) => (
              <li key={p.id}>
                <a
                  href={`#project-${p.id}`}
                  className="grid grid-cols-[2rem_1fr] items-baseline gap-x-2 border-t border-tile-line py-2.5 text-ink transition-colors duration-200 hover:text-accent lg:py-[clamp(0.25rem,0.9vh,1rem)]"
                >
                  <span className="text-xs tabular-nums text-faint">{String(i + 1).padStart(2, '0')}</span>
                  <span className="min-w-0">
                    <span className="block truncate font-medium lg:text-[clamp(1rem,min(1.2vw,2vh),1.25rem)]">{p.title}</span>
                    <span className="hidden truncate text-sm text-faint [@media(min-width:1024px)_and_(min-height:1250px)]:block">{p.tagline}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </Tile>

        <Tile index={5} start={start} className="tile area-links flex flex-col justify-between gap-8">
          <p className="label">Elsewhere</p>
          <ul className="flex items-center justify-between gap-4">
            {socialLinks.map((s) => (
              <li key={s.platform}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-ink transition-colors duration-200 hover:text-accent">
                  {s.platform}<ArrowUpRight className="h-4 w-4 text-faint" />
                </a>
                <span className="mt-1 hidden text-xs text-faint [@media(min-width:1024px)_and_(min-height:800px)]:block">{s.handle}</span>
              </li>
            ))}
            <li>
              <a href={personalInfo.resumeUrl} download={personalInfo.resumeFileName} className="inline-flex items-center gap-1 font-medium text-ink transition-colors duration-200 hover:text-accent">
                CV<span className="sr-only"> (download PDF)</span><ArrowUpRight className="h-4 w-4 rotate-90 text-faint" />
              </a>
              <span className="mt-1 hidden text-xs text-faint [@media(min-width:1024px)_and_(min-height:800px)]:block">PDF</span>
            </li>
          </ul>
        </Tile>
      </motion.div>
    </section>
  );
}
