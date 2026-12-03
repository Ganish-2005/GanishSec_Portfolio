# Ganishsec Portfolio

Personal cybersecurity portfolio built with React, TypeScript, and Vite. It showcases security projects, experience, CTF platforms, bug bounty Hall of Fame recognitions, and contact information.

## Requirements

- Node.js (LTS recommended)
- npm

## Getting started

```bash
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Run TypeScript checks and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
public/              Static assets, including the resume PDFs
src/
  components/        Portfolio UI components
  data/              Portfolio content
  types/             TypeScript data interfaces
  App.tsx            Main page and section composition
  index.css          Global styles and responsive layouts
```

## Updating portfolio content

Edit `src/data/portfolioData.ts` to update profile details, projects, CTF platforms, experience, and achievements. Hall of Fame recognitions are defined in `src/components/HallOfFame.tsx`.

Replace the PDF at `public/resume.pdf` to update the resume linked from the site.

## Deployment

The site is configured for GitHub Pages at:

https://ganish-2005.github.io/GanishSec_Portfolio/

Every push to `main` runs the GitHub Actions workflow in `.github/workflows/deploy.yml`, builds the site, and deploys `dist/` to GitHub Pages. To enable it, open the repository's **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.

To deploy manually to another static host, run `npm run build` and publish the generated `dist/` directory. Update the Vite `base` setting in `vite.config.ts` if the site will be served from a different URL path.
