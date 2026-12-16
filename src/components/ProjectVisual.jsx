import { ArrowRight, Check, GitBranch, Inbox, ScanLine } from 'lucide-react';

export function ProjectVisual({ type, caption, labels }) {
  return (
    <figure className={'project-visual project-visual-' + type}>
      <div className="project-diagram" aria-hidden="true">
        {type === 'workflow' ? (
          <div className="workflow-steps">
            {[Inbox, GitBranch, Check].map((Icon, index) => (
              <div className="workflow-node" key={labels[index]}>
                <span className="workflow-symbol"><Icon size={23} strokeWidth={1.5} /></span>
                <span>{labels[index]}</span>
                {index < 2 && <ArrowRight className="workflow-arrow" size={16} strokeWidth={1.5} />}
              </div>
            ))}
          </div>
        ) : (
          <div className="network-diagram">
            <ScanLine size={32} strokeWidth={1.35} />
            <svg viewBox="0 0 200 100" fill="none" className="network-svg">
              <g className="network-edges">
                {[20, 50, 80].flatMap(y => [15, 38, 62, 85].map(next => <path key={y + '-' + next} d={`M20 ${y} L100 ${next} L180 ${y}`} />))}
              </g>
              <g className="network-nodes">
                {[20, 180].flatMap(x => [20, 50, 80].map(y => <circle key={x + '-' + y} cx={x} cy={y} r="5" />))}
                {[15, 38, 62, 85].map(y => <circle key={y} cx="100" cy={y} r="6" />)}
              </g>
            </svg>
            <div className="network-labels">{labels.map(label => <span key={label}>{label}</span>)}</div>
          </div>
        )}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
