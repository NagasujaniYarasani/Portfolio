import { ArrowDown, ArrowRight, CodeXml, FileText, Mail, MapPin } from 'lucide-react';
import { ProfileIcon } from '../components/ProfileIcon.jsx';
import { DevelopmentScene } from '../components/DevelopmentScene.jsx';
import { TechnologyIcon } from '../components/TechnologyIcon.jsx';
import { portfolio } from '../data/portfolio.js';

export function Hero() {
  const { intro, email, resume } = portfolio;

  return (
    <section id="intro" className="hero" aria-labelledby="intro-heading" tabIndex={-1}>
      <div className="wrap hero-inner">
        <div className="hero-identity">
          <p className="hero-kicker" data-reveal="0">{intro.availability}</p>
          <h1 id="intro-heading" data-reveal="1">{portfolio.name}<span className="hero-period">.</span></h1>
          <p className="hero-title" data-reveal="2">{intro.title}</p>
          <p className="hero-direction" data-reveal="2">{intro.direction}</p>
        </div>
        <div className="hero-details" data-reveal="3">
          <p className="hero-statement">{intro.statement}</p>
          <p className="hero-intro">{intro.introduction}</p>
          <p className="hero-foundation">{intro.foundation}</p>
        </div>
        <div className="hero-technologies" data-reveal="4">
          <p className="label"><CodeXml size={16} aria-hidden="true" /> Technical focus</p>
          <ul className="hero-tech-list" role="list">
            {intro.technologies.map((technology, index) => <li key={technology} style={{ '--item-order': index }}><TechnologyIcon name={technology} />{technology}</li>)}
          </ul>
        </div>
        <div className="hero-actions" data-reveal="5">
          <a className="hero-button hero-button-primary" href="#projects">Explore My Work <ArrowRight className="button-arrow" size={16} aria-hidden="true" /></a>
          <a className="hero-button hero-button-outline" href={import.meta.env.BASE_URL + resume.path} target="_blank" rel="noopener noreferrer">
            <FileText size={16} aria-hidden="true" /> View Résumé
          </a>
        </div>
        <div className="hero-contact" data-reveal="6">
          <ul className="hero-links" aria-label="Professional links">
            {portfolio.links.map(({ label, url }) => (
              <li key={label}><a href={url}><ProfileIcon label={label} />{label}</a></li>
            ))}
            <li><a href={'mailto:' + email}><Mail size={16} aria-hidden="true" />Email</a></li>
          </ul>
          <p className="hero-location"><MapPin size={16} aria-hidden="true" />{portfolio.location}</p>
          <a className="hero-scroll" href="#about" aria-label="Scroll to About me"><ArrowDown size={16} aria-hidden="true" /></a>
        </div>
        <DevelopmentScene />
      </div>
    </section>
  );
}
