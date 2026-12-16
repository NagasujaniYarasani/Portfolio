# Yarasani Naga Sujani Â· Portfolio

A locally reviewed React and Vite portfolio for an entry-level Python full-stack developer with a background in electronics, industrial engineering, and quality testing.

## Local development

Use Node.js 22.19.0 and npm. From the project directory:

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

The development server uses http://127.0.0.1:5173 and the production preview uses http://127.0.0.1:4173. Both bind to loopback. The build output is `dist/`.

## Editing the portfolio

- Update candidate content, project order, statuses, and optional repository and demo links in `src/data/portfolio.js`. Set a projectâ€™s `visible` field to `false` to omit it from the showcase.
- Adjust colors, type scales, spacing, and container width in `src/styles/tokens.css`. Layout changes at 52rem and 42rem, with the skills table stacking at 26rem.
- Latin subsets of Playfair Display, Inter, and IBM Plex Mono are served locally. Their licenses are in `public/fonts/`.

## Content verification before release

- Confirm Foxconn and EMMVEE employment dates, official designations, and responsibilities against the approved rÃ©sumÃ© or employment records. Confirm Foxconnâ€™s current employment status before release.
- Verify the overlapping education dates, institution names, and grades against the academic records.
- Check the certification issuer spelling, NPTEL scores, and Idea Competition entry against the approved rÃ©sumÃ© and supporting records.
- Verify the academic projectâ€™s reported metrics, contact details, and professional profiles. Confirm the candidate-supplied technical and professional skills. Display the Application Support skill group only after its practical skills are confirmed.
- ResolveDesk is marked developed following the ownerâ€™s confirmation. Its workflow illustration is conceptual, not an application screenshot; repository and demo links remain unset until supplied.
- The PDF is served from `public/yarasani naga sujani.pdf`, with its URL and download filename centralized in `src/data/portfolio.js`.

## Netlify release

The Netlify configuration targets Node.js 22.19.0 and publishes `dist/`. Leave `PORTFOLIO_RELEASE_APPROVED` unset until the owner explicitly approves deployment. The draft also sends noindex directives via page metadata and Netlify headers. These directives address indexing only, so keep draft builds local. As part of the approved release, review indexing, add the verified live URL to the page metadata, and confirm HTTPS and response headers on the deployed site.
