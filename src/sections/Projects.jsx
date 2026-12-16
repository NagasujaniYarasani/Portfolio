import { ArrowUpRight, ScanFace, Ticket } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { ProjectVisual } from '../components/ProjectVisual.jsx';
import { TechnologyIcon } from '../components/TechnologyIcon.jsx';
import { portfolio } from '../data/portfolio.js';

function Project({ project, index }) {
  const { id, status, title, subtitle, problem, description, technologies, results, features, visualization, repository, demo } = project;
  const Icon = results ? ScanFace : Ticket;

  return (
    <article className="project" aria-labelledby={id + '-title'} data-reveal={index}>
      <div className="project-copy">
        <p className="label project-status"><Icon size={18} strokeWidth={1.75} aria-hidden="true" />{status}</p>
        <h3 id={id + '-title'}>{title}</h3>
        {subtitle && <p className="project-subtitle">{subtitle}</p>}
        {problem && <p className="project-problem">{problem}</p>}
        <p className="muted">{description}</p>
        <ul className="tech-list" role="list" aria-label="Technologies">
          {technologies.map((technology, itemIndex) => <li key={technology} style={{ '--item-order': itemIndex }}><TechnologyIcon name={technology} /><span>{technology}</span></li>)}
        </ul>
        {(repository || demo) && (
          <div className="project-links">
            {repository && <a href={repository}>Source code <ArrowUpRight size={16} aria-hidden="true" /></a>}
            {demo && <a href={demo}>Live demo <ArrowUpRight size={16} aria-hidden="true" /></a>}
          </div>
        )}
      </div>
      <div className="project-exhibit">
        <div className="tilt-frame" data-tilt="">
          <div className="visual-surface surface-card"><ProjectVisual {...visualization} /></div>
        </div>
        {results && (
          <div className="project-results surface-card dark">
            <h4 className="label">Reported academic results</h4>
            <dl>
              {results.map(({ label, value }) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        )}
        {features && (
          <div className="project-scope surface-card">
            <h4 className="label">Application features</h4>
            <ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const projects = portfolio.projects.filter(({ visible }) => visible !== false);

  return (
    <section className="projects section" id="projects" aria-labelledby="projects-heading" tabIndex={-1}>
      <div className="wrap">
        <div data-reveal=""><SectionHeading id="projects">Projects</SectionHeading></div>
        <div className="project-list">
          {projects.map((project, index) => <Project key={project.id} project={project} index={index} />)}
        </div>
      </div>
    </section>
  );
}
