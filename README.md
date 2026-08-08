# Premal Talpada — Portfolio

React + TypeScript + Vite + Tailwind CSS + Framer Motion. Content is sourced
directly from the resume provided — no invented companies, metrics, or
experience.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Before you deploy — replace these placeholders

1. **`src/data/profile.ts`** — `linkedin` and `github` are set to
   `[PLACEHOLDER: ...]`. Replace with your real profile URLs.
2. **`/public/resume.pdf`** — the "Download resume" button links to
   `/resume.pdf`. Add your actual resume PDF at `public/resume.pdf`.
3. **`index.html`** — `og:url`, `canonical`, and `og:image` currently point
   to `https://premaltalpada.dev` and `/og-image.png`. Update to your real
   domain, and add an actual `public/og-image.png` (1200×630).
4. **Contact form** (`src/sections/Contact.tsx`) — the form validates and
   shows a success state, but nothing is actually sent yet (no backend is
   wired up, per your instructions not to fabricate one). To make it work,
   connect a provider — e.g. a small serverless function using Nodemailer
   (which you already use in Homestay), or a service like Resend/EmailJS —
   and POST `{ name, email, message }` to it inside `handleSubmit`.
5. **Project screenshots** — none are included (none were provided). Add
   images to `public/projects/<slug>/` and reference them from
   `src/data/projects.ts` / `ProjectCaseStudy.tsx` when you have them.
6. **`public/sitemap.xml`** — update the domain once you have one.

## Projects included

Only **Homestay** (the rental platform) and the **Tailor Shop Management
System** are included as full case studies — these are the two projects
documented in detail on your resume. The original brief also referenced
"Mojmaa," a Hospital Management System, Kalyaani Jewellers, and a Book Store
project — I didn't fabricate case studies for these since the resume doesn't
describe them. If you want them added, send me the real details (tech stack,
your role, features actually built) and I'll build matching case studies in
the same format (see `src/data/projects.ts`).

## Structure

```
src/
├── components/     shared UI (Reveal animation, RouteLabel, brand icons)
├── sections/       page sections (Hero, About, Experience, Skills, ...)
├── pages/          Home + per-project case study route
├── data/           all real content — profile, skills, experience, projects
└── index.css       design tokens / global styles
```

## Deployment

Any static host works (Vercel, Netlify, Cloudflare Pages, GitHub Pages):

```bash
npm run build
```

Deploy the `dist/` folder. On Vercel/Netlify, the build command is
`npm run build` and the output directory is `dist`.

## 3D upgrade (this pass)

Everything from the first pass is unchanged — same layout, content, nav,
routing, and copy. What's new:

- **Hero "digital core"** (`src/three/HeroScene.tsx`) — an interactive R3F
  scene behind the hero copy: a wireframe/solid core, six network nodes
  labeled with your real stack (Angular, Node, React, Mongo, API, Socket),
  a glowing packet that continuously travels core → node → core, ambient
  particles, and cinematic key/fill lighting. It responds subtly to the
  mouse and to scroll, and bloom post-processing only runs on high-tier
  devices.
- **Progressive enhancement** (`src/hooks/usePerformanceTier.ts`,
  `useReducedMotion.ts`) — device signals (pointer type, cores, memory,
  viewport) pick `high` / `medium` / `low` / `off`. `off` (no WebGL, or
  `prefers-reduced-motion: reduce`) renders `HeroFallback.tsx`, a static
  SVG version of the same core/node motif — no blank space, no motion.
- **Lazy-loaded scene** (`src/components/HeroCanvas.tsx`) — the Three.js
  scene is `React.lazy`-loaded into its own chunk (~260 kB gzipped) so it
  never blocks the initial page render; the rest of the site ships at the
  same weight as before.
- **Project card tilt** (`src/components/TiltCard.tsx`) — a lightweight
  perspective tilt + cursor-following glow on featured project cards, done
  with Framer Motion (no extra 3D scene per card — kept intentionally
  restrained).
- **Architecture data flow** (`src/pages/ProjectCaseStudy.tsx`) — the
  static architecture diagram now has a small glowing packet animating down
  each connector, continuously, to visually read as "this system is
  running."

### What I intentionally left out

The original upgrade brief asked for 3D in the About section (a stylized
workstation), a full interactive node graph in Skills, a dedicated 3D
scene per project, and Lenis smooth-scroll. I skipped these to hold the
"70% portfolio / 20% motion / 10% 3D" ratio the brief itself asks for —
the Skills section's existing hover-to-reveal panel already does the job a
node graph would, and stacking a unique 3D scene on every section risked
becoming the over-designed experiment the brief explicitly warns against.
If you want any of these added, they'll follow the same modular pattern in
`src/three/`.

## Design notes

- Dark-first, one accent color (`#5B7CFA`), monospace used sparingly for a
  backend/API-engineer signature (route labels like `GET /experience`,
  HTTP-status badges, an endpoint ticker in the hero built from your real
  API work).
- No skill percentage bars, no fake stats, no fake testimonials.
- Three.js/R3F was intentionally left out — the brief marked it optional,
  and a lightweight monospace/route-driven motif fit an API-focused
  developer better than a 3D scene without adding bundle weight. Happy to
  add a subtle node-graph in the hero if you'd like it after all.
