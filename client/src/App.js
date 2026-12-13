import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero, { INTRO_KEY } from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import About from './components/About';
import Recognition from './components/Recognition';
import Contact from './components/Contact';
import Band from './components/Band';

const ROLES = ['Software Engineer', 'Web', 'Mobile', 'AI'];
const STACK = ['React', 'Node.js', 'Flutter', 'Firebase', 'Python', 'MongoDB'];

// Decided before the first paint so the tiles never flash before the intro.
function shouldPlayIntro() {
  try {
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      && !window.location.hash
      && !window.sessionStorage.getItem(INTRO_KEY);
  } catch (error) {
    return false;
  }
}

function App() {
  const [intro] = useState(shouldPlayIntro);
  // The browser looks for the #hash target before React renders it, so a shared link would stay at the top.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'instant' });
    const y = window.scrollY;
    // A late web-font swap reflows the page (~200px on phones) and leaves the target under the fixed nav.
    document.fonts.ready.then(() => {
      if (window.scrollY === y) el.scrollIntoView({ behavior: 'instant' });
    });
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen overflow-x-clip">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-bg">
          Skip to content
        </a>
        <Navbar intro={intro} />
        <main id="main">
          <Hero intro={intro} />
          {/* Opaque and above the pinned hero, so the page slides up over it */}
          <div className="relative z-10 bg-bg">
            <Band items={ROLES} />
            <Projects />
            <Experience />
            <Band items={STACK} reverse />
            <About />
            <Recognition />
          </div>
        </main>
        <Contact />
      </div>
    </MotionConfig>
  );
}

export default App;
