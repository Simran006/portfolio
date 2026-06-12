# Simran Saggu — Portfolio

A personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion. Features a terminal-style hero, an animated "resume puller" that follows you down the page, animated skill/project sections, a tech-stack memory matching game, and a local visit counter.

## Run it locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Customize

- All text content (name, skills, projects, experience) lives in `src/data/content.js`.
- Your resume PDF is at `public/resume.pdf` — replace it with an updated version any time; keep the filename `resume.pdf`, or update the `resumeHref` prop in `src/App.jsx`.
- Colors and fonts are defined in `tailwind.config.js`.
- Social links (`github`, `linkedin`) are in `src/data/content.js` — update them to your real profile URLs.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Deploy live (Vercel — recommended, free)

1. Go to https://vercel.com and sign in with GitHub.
2. Click "Add New → Project" and select your portfolio repo.
3. Framework preset: Vite (auto-detected). Leave build settings as default (`npm run build`, output `dist`).
4. Click Deploy. You'll get a live URL like `https://your-portfolio.vercel.app`.

## Deploy live (Netlify — alternative, free)

1. Go to https://app.netlify.com and sign in with GitHub.
2. "Add new site → Import an existing project" and pick your repo.
3. Build command: `npm run build`, publish directory: `dist`.
4. Click Deploy.

## Deploy live (GitHub Pages)

```bash
npm install -D gh-pages
```

Add to `package.json` scripts:
```json
"deploy": "vite build && gh-pages -d dist"
```

Add to `vite.config.js`:
```js
export default defineConfig({
  base: '/<repo-name>/',
  // ...existing config
})
```

Then run:
```bash
npm run deploy
```

Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

## Notes

- The visit counter uses `localStorage`, so it counts visits per device/browser, not across all visitors globally. To get real cross-visitor analytics emailed to you, you'd need a backend + database (e.g. Supabase) and an email service (e.g. Resend) — happy to help set that up as a next step.
- Reduced-motion preferences are respected automatically.
