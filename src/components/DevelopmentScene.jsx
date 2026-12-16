import { Braces, Database, Layers3 } from 'lucide-react';
import { TechnologyIcon } from './TechnologyIcon.jsx';

// An abstract software stack, not a screenshot or a claim about a shipped product.
export function DevelopmentScene() {
  return (
    <div className="hero-visual tilt-frame" data-tilt="" data-reveal="7" aria-hidden="true">
      <div className="scene-surface tilt-surface">
        <div className="scene-orbit" />
        <div className="scene-ground" />
        <div className="scene-stack">
          <div className="scene-layer scene-data"><Database size={20} strokeWidth={1.5} /><span>DATA</span><i /><i /><i /></div>
          <div className="scene-layer scene-logic"><Braces size={20} strokeWidth={1.5} /><span>LOGIC</span><i /><i /><i /></div>
          <div className="scene-window">
            <div className="scene-window-bar"><span /><span /><span /><b>application / layers</b></div>
            <div className="scene-window-body">
              <div className="scene-pipeline">
                <div><TechnologyIcon name="JavaScript (ES6)" /><span>Interface<small>JavaScript · HTML · CSS</small></span></div>
                <div><TechnologyIcon name="Python" /><span>Application logic<small>Python · Django</small></span></div>
                <div><Database size={16} strokeWidth={1.5} /><span>Data layer<small>SQL · MySQL</small></span></div>
              </div>
            </div>
          </div>
        </div>
        <span className="scene-chip scene-chip-python"><TechnologyIcon name="Python" />Python</span>
        <span className="scene-chip scene-chip-django"><TechnologyIcon name="Django" />Django</span>
        <div className="scene-caption"><Layers3 size={16} strokeWidth={1.5} /><span>Interface <b>→</b> Logic <b>→</b> Data</span></div>
      </div>
    </div>
  );
}
