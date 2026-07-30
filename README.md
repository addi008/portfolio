# Portfolio 3D

🚀 **[Live Demo](https://portfolio-5pyo.vercel.app/)**

A 3D interactive personal portfolio built with React, Three.js (via React Three
Fiber), and Vite. Dark/light corporate-grade UI — restrained blue/violet
duotone, glass surfaces, generous whitespace — designed to read as
professional and resume-ready rather than a decorative HUD.

## Stack

- **Vite + React 18 + TypeScript**
- **Three.js / @react-three/fiber / @react-three/drei** — 3D scenes
- **@react-three/postprocessing** — bloom/vignette on the hero
- **framer-motion** — DOM-layer animation
- **zustand** — theme state
- **react-hook-form + zod** — contact form validation
- **react-hot-toast** — submission feedback

## Getting started (Windows)

1. Install [Node.js LTS](https://nodejs.org) (v18 or v20). Confirm with:
   ```
   node -v
   npm -v
   ```
2. Open this folder in a terminal (PowerShell, Command Prompt, or your editor's
   integrated terminal) and install dependencies:
   ```
   npm install
   ```
3. Copy the env example and configure your contact form endpoint later (optional
   for now — the form works with a simulated submission out of the box):
   ```
   copy .env.example .env
   ```
   **Windows Notepad gotcha:** if you create `.env` by hand instead of copying,
   Notepad silently saves it as `.env.txt`. In File Explorer, go to **View →
   Show → File name extensions** so you can see and fix this if it happens.
4. Run the dev server:
   ```
   npm run dev
   ```
   Opens automatically at `http://localhost:5173`.

If port 5173 is already in use (leftover process from another project), find
and stop it:
```
netstat -ano | findstr :5173
taskkill /PID <pid_from_above> /F
```

## Adding your content

- **Projects**: edit `src/data/projects.ts` — title, description, tags, and
  live/repo links. The grid and 3D card previews update automatically.
- **Resume**: drop your PDF into `public/resume/` and name it exactly
  `Aditya_Yadav_Resume.pdf` (see the placeholder note in that folder). Both download
  buttons already point to it.
- **Bio / timeline / skills**: edit `src/components/sections/AboutSection.tsx`.
- **Contact backend**: see the comments at the top of `src/lib/sendMessage.ts`
  for three options (your own serverless function, EmailJS, or Formspree).
  Until you wire one in, submissions are simulated so you can test the UI.
- **Colors/fonts**: all design tokens live at the top of
  `src/styles/globals.css` under `:root` and `[data-theme="light"]`.

## Build & preview production output

```
npm run build       # type-checks then builds to dist/
npm run preview      # serves the production build locally
```

## Deployment (Vercel/Netlify)

1. Push this folder to a GitHub repo.
2. Import the repo in Vercel or Netlify — both auto-detect Vite:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Add `VITE_CONTACT_ENDPOINT` (and any email-provider keys, if you build a
   serverless contact function) as environment variables in the host's
   dashboard — never commit real keys to `.env`.

## Performance notes already built in

- Every 3D `<Canvas>` beyond the hero lazy-mounts only when scrolled into view
  (`SceneRenderer` uses `react-intersection-observer`).
- `dpr` is capped at `[1, 1.5]` to avoid over-rendering on high-DPI screens.
- `prefers-reduced-motion` disables camera auto-rotation, mouse-follow tilt,
  and bloom post-processing.
- Three.js/R3F/postprocessing are split into a separate chunk in
  `vite.config.ts` so the initial JS payload for text content stays small.

## Next steps (Phase 2, from the original plan)

- Swap the procedural hero shape for a custom Draco-compressed `.glb` model if
  you want a more personal/branded mark.
- Add scroll-triggered camera movement between sections.
- Wire up a real contact backend and test spam handling under load.
- Run a Lighthouse + screen reader (NVDA/VoiceOver) pass before your final
  placement-season push.
