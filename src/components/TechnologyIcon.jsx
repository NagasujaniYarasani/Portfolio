import { technologyPaths, vscodeIcon } from './technologyPaths.js';

// Concepts without a distinct brand identity intentionally remain text-only.
export function TechnologyIcon({ name }) {
  const path = technologyPaths[name];
  const vscode = name === 'Visual Studio Code';
  if (!path && !vscode) return null;

  return (
    <svg className="technology-icon" width="16" height="16" viewBox={vscode ? vscodeIcon.viewBox : '0 0 24 24'} fill="currentColor" aria-hidden="true" focusable="false">
      {vscode ? vscodeIcon.paths.map((value) => <path key={value} d={value} />) : <path d={path} />}
    </svg>
  );
}
