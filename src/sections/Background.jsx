import { Activity, BookOpen, Brain, BriefcaseBusiness, CodeXml, Database, GraduationCap, ListChecks, PanelsTopLeft, Puzzle, Search, Server, Terminal, Ticket, Wrench } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { TechnologyIcon } from '../components/TechnologyIcon.jsx';
import { portfolio } from '../data/portfolio.js';

const aboutIcons = {
  education: GraduationCap,
  experience: BriefcaseBusiness,
  development: CodeXml,
  analysis: Brain,
  curiosity: Search,
  problemSolving: Puzzle,
  detail: ListChecks,
  learning: BookOpen,
};

const skillIcons = {
  languages: Terminal,
  frontend: PanelsTopLeft,
  backend: Server,
  databases: Database,
  apis: CodeXml,
  tools: Wrench,
  testing: Activity,
  concepts: BookOpen,
  professional: BriefcaseBusiness,
  support: Ticket,
};

export function About() {
  const { label, heading, supportingHeading, paragraphs, journey, qualities } = portfolio.about;

  return (
    <section className="wrap section about-section" id="about" aria-labelledby="about-label about-heading" tabIndex={-1}>
      <div className="about-story" data-reveal="">
        <div>
          <p className="label about-label" id="about-label">{label}</p>
          <h2 className="about-heading" id="about-heading">{heading}</h2>
          <p className="about-statement">{supportingHeading}</p>
        </div>
        <div className="about-copy muted">
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
      <ol className="about-journey" role="list" aria-label="Career journey">
        {journey.map(({ id, title, description }, index) => {
          const Icon = aboutIcons[id];
          return (
            <li className="tilt-frame" key={id} data-reveal={index} data-tilt="">
              <div className="about-stage surface-card">
                <span className="icon-tile" aria-hidden="true"><Icon size={20} strokeWidth={1.75} /></span>
                <h3>{title}</h3>
                <p className="muted">{description}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="about-drives" data-reveal="1">
        <h3 className="label" id="about-drives-heading">What drives me</h3>
        <ul className="about-qualities" role="list" aria-labelledby="about-drives-heading">
          {qualities.map(({ id, title }) => {
            const Icon = aboutIcons[id];
            return (
              <li key={id}>
                <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                {title}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="experience section" id="experience" aria-labelledby="experience-heading" tabIndex={-1}>
      <div className="wrap split-section experience-layout">
        <div data-reveal="">
          <SectionHeading id="experience">Professional experience</SectionHeading>
          <p className="section-summary">An industrial engineering background in failure analysis and quality testing.</p>
        </div>
        <ol className="experience-list" role="list">
          {portfolio.experience.map(({ company, area, location, dates, responsibilities }, index) => (
            <li className="experience-entry" key={company} data-reveal={index}>
              <article className="surface-card experience-card">
                <div className="experience-head">
                  <span className="icon-tile"><BriefcaseBusiness size={20} strokeWidth={1.75} aria-hidden="true" /></span>
                  <div>
                    <h3>{company}</h3>
                    <p className="experience-role">{area}</p>
                    <p className="label experience-date"><span>{location}</span>{' '}<span>{dates}</span></p>
                  </div>
                </div>
                <ul className="responsibilities" role="list">
                  {responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Skills() {
  const groups = portfolio.skills.filter(({ visible }) => visible !== false);

  return (
    <section className="wrap section" id="skills" aria-labelledby="skills-heading" tabIndex={-1}>
      <div data-reveal="">
        <SectionHeading id="skills">Technical skills</SectionHeading>
        <p className="section-summary">Programming, web development, testing, and professional skills.</p>
      </div>
      <div className="skill-list">
        {groups.map(({ id, group, items }, index) => {
          const Icon = skillIcons[id];
          return (
            <article className="surface-card skill-group" key={id} data-reveal={index}>
              <div className="skill-head">
                <span className="icon-tile"><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span>
                <h3>{group}</h3>
              </div>
              <ul className="skill-items" role="list">
                {items.map((item, itemIndex) => <li key={item} style={{ '--item-order': itemIndex }}><TechnologyIcon name={item} /><span>{item}</span></li>)}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
