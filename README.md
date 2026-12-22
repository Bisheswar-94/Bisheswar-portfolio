# Bisheswar Bhattacharjee — Cybersecurity Portfolio

A responsive React and TypeScript portfolio for cybersecurity, networking, and project work. The interface uses a compact bento layout, subtle motion, and a dark lime-accented theme.

## Run locally

Install Node.js 20 or later, then run:

```sh
npm install
npm run dev
```

Vite prints the local address. Open it in a browser. `npm run build` creates the production build in `dist/`; `npm run preview` serves that build locally.

## Project structure

- `src/App.tsx` contains the page sections, responsive navigation, project data, and scroll reveal behavior.
- `src/styles.css` contains the design system, responsive layout, and motion.
- `src/main.tsx` mounts the React app.
- `index.html` is the small Vite document shell; visible portfolio content is rendered from TypeScript components.
- `assets/` contains the existing portrait, project artwork, résumé, and favicon.

## Personal content

Update the typed `projects` and `skillGroups` data in `src/App.tsx` when projects or skills change. The contact links and résumé path are in the same file.
