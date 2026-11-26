# Atharv Patil · Portfolio

My portfolio website: **https://atharv1414.github.io/**

It shows my selected work, a build log of the projects I make every day, and a searchable list of every project on my GitHub.

## How it works

- **React 19, SCSS and Vite.** The site is static and has no tracking or third-party requests. Fonts are bundled.
- **The project list updates itself.** `scripts/sync-projects.mjs` reads the tables in the [daily-projects](https://github.com/Atharv1414/daily-projects) README, a short list of standalone repositories, and the first sentence of each project's README. It writes `src/data/projects.json`. GitHub Actions runs it and redeploys every day, so a new project appears on the site the day after it is pushed. If GitHub cannot be reached, the last saved list is used.
- **Hand-written parts** live in `src/data/`: `profile.js` (experience, education, skills and contact links) and `featured.js` (the case studies and their figures, taken from each project's README).
- **Light and dark themes** follow the system setting, and the visitor's choice is remembered.

## Run it

```bash
npm install
npm run sync     # refresh the project list (optional)
npm run dev
```

## Checks

```bash
npm run lint     # ESLint and Stylelint
npm test         # Vitest: sync parsing, sorting and filtering, and the page itself
npm run e2e      # Playwright on desktop and phone: axe accessibility in light and dark, no sideways scrolling, images, filters
```

Every push runs all of these, then builds and deploys to GitHub Pages.

## Licence

Code: MIT. Screenshots and text: © Atharv Patil.
