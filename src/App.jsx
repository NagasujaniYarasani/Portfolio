import { useLayoutEffect, useRef } from 'react';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { Hero } from './sections/Hero.jsx';
import { About, Experience, Skills } from './sections/Background.jsx';
import { Projects } from './sections/Projects.jsx';
import { Education, Credentials } from './sections/Education.jsx';
import { Contact } from './sections/Contact.jsx';
import { usePortfolioMotion } from './usePortfolioMotion.js';

function navigateToSection(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link = event.target.closest?.('a[href^="#"]');
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;

  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;

  event.preventDefault();
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start' });

  const { location, history } = globalThis;
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
}

export default function App({ initialHash }) {
  const rootRef = useRef(null);
  usePortfolioMotion(rootRef);

  useLayoutEffect(() => {
    if (!initialHash || initialHash === '#intro') return;

    // The fragment target may not exist when the browser first tries to scroll.
    const target = document.getElementById(initialHash.slice(1));
    target?.scrollIntoView({ behavior: 'instant' });
    target?.focus({ preventScroll: true });
  }, [initialHash]);

  return (
    <div ref={rootRef} onClick={navigateToSection}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <div className="qualifications wrap">
          <Education />
          <Credentials />
        </div>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
