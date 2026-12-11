# Content Guide

Add or update content in the `content/` typed TypeScript files. Components should only render these data modules.

## Add a project

1. Open `content/projects.ts`.
2. Add an object with a unique `slug`, name, summary, problem, role, stack, features, learned points, status, and categories.
3. Copy approved screenshots into `public/projects/<slug>/`, for example `public/projects/jeep-ps-tracker/student-map.webp`.
4. Add each screenshot path and descriptive alt text to its `screenshots` array:

   ```ts
   screenshots: [
     {
       src: "/projects/jeep-ps-tracker/student-map.webp",
       alt: "Student app map showing jeepney locations",
       caption: "Live jeepney map",
     },
     {
       src: "/projects/jeep-ps-tracker/driver-view.webp",
       alt: "Driver app location broadcast screen",
       caption: "Driver location sharing",
     },
   ],
   ```

   The project logo is used on the card and case-study header. The screenshots appear in order in the case-study carousel. Set `screenshotOrientation: "landscape"` for wide screenshots; portrait is the default.
5. Check screenshots for private details before adding them, then run `npm run build`.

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

## Add a profile photo

1. Use a photo you approve for public display. Remove location/EXIF metadata and keep the optimized image around 200 KB or less.
2. Copy it into `public/` as `public/profile.jpg` (or replace the current file).
3. In `content/profile.ts`, set `photo: "/profile.jpg"` in the `profile` object.
4. Run `npm run build`. The hero will show the image instead of the initials placeholder.
