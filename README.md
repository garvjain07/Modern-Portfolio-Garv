# Garv Jain — Portfolio

A responsive single-page portfolio built with React 18, Vite, Tailwind CSS 3, Framer Motion, Lucide and React Icons.

## Setup

```bash
npm ci
npm run dev
```

Create a production build with:

```bash
npm run build
```

Preview the production build locally with:

```bash
npm run preview
```

## Update content

Edit the data modules in `src/data/`:

- `projects.js` — featured and other project cards
- `experience.js` — work experience timeline
- `leadership.js` — campus and community contributions
- `skills.js` — skill groups and marquee items
- `achievements.js` — achievements and certification
- `config.js` — contact details and social profile URLs

## Add images and resume

Place the profile photo at `public/assets/profile.jpg`; if it is missing, the profile frame displays a styled fallback. Featured project cards are text-only. The resume at `public/resume.pdf` is publicly downloadable; replace it to update the download.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, create a project and import the GitHub repository.
3. Use the repository root as the project root and the Vite preset. Confirm these build settings:
   - Install command: `npm ci`
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy. Vercel can then build and deploy future pushes from the connected branch.

This frontend does not currently require deployment environment variables. Treat all files in `public/`, content in `src/`, and site metadata as public. Do not put secrets in frontend code or `VITE_` environment variables; values used by Vite in client code can be included in the browser bundle.

Before deploying, review the public portfolio content and `public/resume.pdf` for information you do not want online, including phone numbers and document metadata.
