import { portfolio } from '../src/data/portfolio.js';

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

// Essential information remains available if JavaScript is disabled or fails to load.
// React replaces this fallback on mount; all candidate copy still comes from one source.
export function portfolioFallback() {
  let base = '/';
  return {
    name: 'portfolio-html-fallback',
    configResolved(config) { base = config.base; },
    transformIndexHtml(html) {
      const { name, intro, email, links, resume } = portfolio;
      const profiles = links.map(({ label, url }) => `<a href="${escapeHtml(url)}">${escapeHtml(label)}</a>`).join(' Â· ');
      return html.replace('<!--portfolio-fallback-->', `<main class="wrap section app-fallback">
        <h1>${escapeHtml(name)}</h1>
        <p>${escapeHtml(intro.title)}</p>
        <p>${escapeHtml(intro.direction)}</p>
        <p>${escapeHtml(intro.availability)}</p>
        <p>${escapeHtml(intro.introduction)}</p>
        <p>${escapeHtml(intro.foundation)}</p>
        <p><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a> Â· ${profiles}</p>
        <p><a href="${escapeHtml(base + resume.path)}" download="${escapeHtml(resume.filename)}">Download Résumé</a></p>
        <noscript><p>Enable JavaScript to explore the complete portfolio.</p></noscript>
      </main>`);
    },
  };
}
