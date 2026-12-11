# Content Guide

Add or update content in the `content/` typed TypeScript files. Components should only render these data modules.

## Add a project

1. Open `content/projects.ts`.
2. Add an object with a unique `slug`, name, summary, problem, role, stack, features, learned points, status, category, and optional links/screenshot.
3. Add its screenshot to `public/` if approved.
4. Run `npm run build`.

## Add a certificate

1. Open `content/certifications.ts`.
2. Add the title, issuer, date, and type.
3. Put approved certificate files in `public/certificates/` only.

## Add or change a skill

1. Open `content/skills.ts`.
2. Use only `Comfortable`, `Working knowledge`, or `Learning`.
3. Keep it honest and do not add percentage values.

## Replace the resume

1. Put the approved PDF in `public/BONIFACIO_CV.pdf`.
2. Keep the profile resume path in `content/profile.ts` unchanged unless the filename changes.
