import { Award, GraduationCap } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { portfolio } from '../data/portfolio.js';

export function Education() {
  return (
    <section className="education" id="education" aria-labelledby="education-heading" tabIndex={-1}>
      <div data-reveal=""><SectionHeading id="education">Education</SectionHeading></div>
      <ul className="qualification-list" role="list">
        {portfolio.education.map(({ institution, qualification, location, dates, grade }, index) => (
          <li className="surface-card qualification-card" key={institution} data-reveal={index}>
            <span className="icon-tile"><GraduationCap size={20} strokeWidth={1.75} aria-hidden="true" /></span>
            <div>
              <p className="label">{dates}</p>
              <h3>{institution}</h3>
              <p className="muted">{qualification}</p>
              <p className="muted education-location">{location}</p>
              <p className="education-grade">{grade}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Credentials() {
  return (
    <section className="credentials" id="certifications" aria-labelledby="certifications-heading" tabIndex={-1}>
      <div data-reveal=""><SectionHeading id="certifications">Certifications and achievements</SectionHeading></div>
      <ul className="qualification-list credential-list" role="list">
        {portfolio.credentials.map(({ title, issuer, detail }, index) => (
          <li className="surface-card qualification-card" key={title} data-reveal={index}>
            <span className="icon-tile"><Award size={18} strokeWidth={1.75} aria-hidden="true" /></span>
            <div>
              <h3>{title}</h3>
              <p className="muted">{issuer}</p>
              <p className="label credential-detail">{detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
