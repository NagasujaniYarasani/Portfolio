import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { portfolio } from '../data/portfolio.js';

const navigation = [
  { label: 'About', target: 'about' },
  { label: 'Experience', target: 'experience' },
  { label: 'Skills', target: 'skills' },
  { label: 'Projects', target: 'projects' },
  { label: 'Education', target: 'education' },
  { label: 'Contact', target: 'contact' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('intro');
  const header = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    const sections = ['intro', ...navigation.map(({ target }) => target)]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    let frame = 0;

    function updateActiveSection() {
      frame = 0;
      const viewport = document.documentElement;
      const offset = (header.current?.getBoundingClientRect().bottom ?? 0) + 16;
      const atEnd = viewport.scrollHeight > viewport.clientHeight
        && Math.ceil(globalThis.scrollY + viewport.clientHeight) >= viewport.scrollHeight - 2;
      const current = atEnd ? sections.at(-1) : sections.findLast((section) => section.getBoundingClientRect().top <= offset);
      setActiveSection(current?.id ?? 'intro');
    }

    function scheduleUpdate() {
      if (!frame) frame = globalThis.requestAnimationFrame(updateActiveSection);
    }

    const observer = globalThis.ResizeObserver && new globalThis.ResizeObserver(([entry]) => {
      const height = entry.target.getBoundingClientRect().height;
      document.documentElement.style.setProperty('--site-header-offset', height + 'px');
      scheduleUpdate();
    });
    if (header.current) observer?.observe(header.current);
    scheduleUpdate();
    globalThis.addEventListener('scroll', scheduleUpdate, { passive: true });
    globalThis.addEventListener('resize', scheduleUpdate);
    return () => {
      globalThis.removeEventListener('scroll', scheduleUpdate);
      globalThis.removeEventListener('resize', scheduleUpdate);
      globalThis.cancelAnimationFrame(frame);
      observer?.disconnect();
      document.documentElement.style.removeProperty('--site-header-offset');
    };
  }, []);

  function closeMenu() {
    setIsOpen(false);
  }

  function handleEscape(event) {
    if (event.key === 'Escape' && isOpen) {
      closeMenu();
      toggle.current?.focus();
    }
  }

  return (
    <header ref={header} className="site-header" onKeyDown={handleEscape}>
      <div className="wrap header-inner" onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}>
        <a className="brand" href="#intro" onClick={closeMenu} aria-current={activeSection === 'intro' ? 'location' : undefined}>
          <span className="brand-mark" aria-hidden="true">{portfolio.initials}</span>
          <span>{portfolio.name}</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          ref={toggle}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="site-navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
        <nav id="site-navigation" className="site-nav" aria-label="Primary navigation" data-open={isOpen}>
          {navigation.map(({ label, target }) => (
            <a
              className={target === 'contact' ? 'nav-contact' : undefined}
              key={target}
              href={'#' + target}
              onClick={closeMenu}
              aria-current={activeSection === target ? 'location' : undefined}
            >
              {label}
              {target === 'contact' && <ArrowUpRight size={15} aria-hidden="true" />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
