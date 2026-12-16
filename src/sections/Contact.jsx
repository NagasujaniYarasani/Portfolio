import { ArrowUpRight, FileText, Mail, MapPin } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { ProfileIcon } from '../components/ProfileIcon.jsx';
import { portfolio } from '../data/portfolio.js';

export function Contact() {
  return (
    <section className="contact section" id="contact" aria-labelledby="contact-heading" tabIndex={-1}>
      <div className="wrap split-section contact-layout">
        <div className="contact-copy" data-reveal="">
          <SectionHeading id="contact">{portfolio.contact.heading}</SectionHeading>
          <p>{portfolio.contact.introduction}</p>
          <p className="contact-location"><MapPin size={18} strokeWidth={1.75} aria-hidden="true" />{portfolio.location}</p>
        </div>
        <div className="contact-actions">
          <a className="contact-link contact-email" href={'mailto:' + portfolio.email} data-reveal="1">
            <span className="icon-tile"><Mail size={20} strokeWidth={1.75} aria-hidden="true" /></span>
            <span><strong>Email</strong><span className="contact-address">{portfolio.email}</span></span>
            <ArrowUpRight className="contact-arrow" size={17} aria-hidden="true" />
          </a>
          <ul className="social-links" role="list" aria-label="Professional profiles" data-reveal="2">
            {portfolio.links.map(({ label, url }) => (
              <li key={label}>
                <a className="contact-link" href={url}>
                  <span className="icon-tile"><ProfileIcon label={label} /></span>
                  <strong>{label}</strong>
                  <ArrowUpRight className="contact-arrow" size={17} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="resume" id="resume" tabIndex={-1} data-reveal="3">
            <span className="icon-tile"><FileText size={20} strokeWidth={1.75} aria-hidden="true" /></span>
            <a href={import.meta.env.BASE_URL + portfolio.resume.path} download={portfolio.resume.filename}>Download Résumé</a>
          </div>
        </div>
      </div>
    </section>
  );
}
