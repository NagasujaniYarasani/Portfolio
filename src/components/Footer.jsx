import { ArrowUp } from 'lucide-react';
import { portfolio } from '../data/portfolio.js';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span className="footer-signature"><span className="brand-mark" aria-hidden="true">{portfolio.initials}</span>{portfolio.name}</span>
        <a href="#intro">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
