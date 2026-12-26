# Marella Venkata Deepak

A static engineering portfolio with keyboard-accessible system diagrams and project studies. Built with Next.js App Router, TypeScript, Tailwind CSS and Motion. Manrope and IBM Plex Mono are served locally.

## Local development

Use Node.js 24 and Python 3. Run `npm ci` and `npm run dev`. For a production export and Playwright checks run

```sh
npx playwright install chromium
npm run build
npm test
```

Tests serve the export only on loopback. Set PW_CHANNEL to chrome to use an installed Chrome browser. The desktop and mobile suites check every case study, screenshots, diagram controls, the theme switch, navigation and PDF download.

## Publishing

Use a clean checkout with no local assets. Test a root export, then rebuild with NEXT_PUBLIC_BASE_PATH set to /marella-portfolio. Add .nojekyll and publish the out directory on the gh-pages branch. For a custom domain use an empty path. The footer uses the owner’s verified LinkedIn URL in app/page.tsx. Update portfolio.spec.ts when changing that URL.

## Updating the evidence

Edit app/projects.ts. Keep project captures under public and link the specific PR or test evidence. CodeLens, CloudPulse and Sentinel images show the public entry screens. The MediChain image comes from the team repository’s screenshots directory. QuantWarden shows my documentation branch. Research status reflects acceptance only. The public source omits binary captures and résumé files. Their controls appear only when those files exist locally at build time. Keep them out of public deployments without explicit permission.



## Research

The research section links to the [ICDDS accepted papers website](https://ieeecsbangalorechapter.github.io/icdds/accepted-papers.html). Search for MediChain AI. The author-approved public manuscript and first-page preview omit all four email addresses. The original manuscript, internship certificate and résumé stay outside the published build.
