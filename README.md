# Ramil Merida Bonifacio - Developer Portfolio

A responsive developer portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Setup

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` - local development server
- `npm run typecheck` - strict TypeScript check
- `npm run lint` - ESLint
- `npm run build` - production build
- `npm start` - serve the production build

## Structure

- `content/` - typed portfolio content
- `src/components/portfolio.tsx` - main page renderer
- `src/app/projects/[slug]/page.tsx` - project case-study pages
- `public/` - resume and social preview assets
- `docs/` - approved content and content guide
- `DEVELOPMENT_STATUS.md` - resume state and test status

## Content

Portfolio facts are maintained in `content/`. Approved content is recorded in `docs/CONTENT_APPROVED.md`. Follow `docs/CONTENT_GUIDE.md` when adding projects, certificates, skills, or replacing the resume.
