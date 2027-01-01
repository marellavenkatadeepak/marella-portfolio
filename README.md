# Venkata Deepak Marella · Engineering portfolio

[Live portfolio](https://marellavenkatadeepak.github.io/marella-portfolio/) · [Public résumé](public/resume.pdf) · [Case study data](app/projects.ts)

Explore a [worker recovery drill](https://marellavenkatadeepak.github.io/marella-portfolio/#project-taskforge), trace a code review when AI is unavailable, or inspect the [Sentinel confusion matrix](https://marellavenkatadeepak.github.io/marella-portfolio/#project-sentinel). Open a project and choose **Copy link** to share its case study.

![TaskForge browser sandbox](public/taskforge.jpg)

## Run locally

With Node.js 22 and Python 3 on PATH, run `npm ci` and `npm run dev`. Open http://localhost:3000. The site uses Next.js static export, TypeScript and locally bundled fonts.

## Check the GitHub Pages build

Run in PowerShell from the repository root. Use an installed Chrome browser or omit PW_CHANNEL and install Chromium with `npx playwright install chromium`.

```powershell
$env:NEXT_PUBLIC_BASE_PATH = '/marella-portfolio'
$env:PW_CHANNEL = 'chrome'
npm run build
npm test
```

The tests serve **out/** on loopback, exercise mobile and desktop navigation, open shared links, check the two PDF responses and load each configured image. Publish the contents of **out/** at the root of **gh-pages**, retaining **.nojekyll**. Leave the base path unset for a root deployment.

## Updating evidence

Edit the study descriptions, links and diagram labels in [projects.ts](app/projects.ts). Set photo to an empty string for a text-only case study. Store images in public and describe any simulated data in the caption. Check the public PDF for private contact details before replacing it.
