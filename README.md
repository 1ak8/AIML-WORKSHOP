# AI/ML Basics — a beginner's learning library

A full-width, beginner-first AI/ML learning library built with React, Vite and Tailwind CSS.
Ten plain-language lessons, an interactive nearest-neighbour demo, and a transparent recommender
lab where you can move the weights and watch the feed change.

Live site: https://1ak8.github.io/AIML-WORKSHOP/

## Features

- **Ten lessons** with a real in-page reader, topics, level and reading time.
- **Teach the machine** demo — click to drop points and watch the decision boundary redraw.
- **Recommender lab** — interest chips plus content / behaviour / popularity weight sliders.
- **Method comparison** — popular, content-based, collaborative and hybrid, side by side.
- **30-day roadmap** and a beginner FAQ.
- Responsive from 320px to ultrawide, with keyboard-accessible dialogs and reduced-motion support.

## Run locally

```bash
pnpm install
pnpm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## Build

```bash
pnpm run build
```

The static site is written to `dist/`.

## Deployment

- **GitHub Pages:** pushing to `main` runs `.github/workflows/deploy-pages.yml`, which builds with
  `VITE_BASE=/AIML-WORKSHOP/` and publishes `dist/` to Pages.
- **Vercel:** import the repo, keep the default build command `pnpm run build` and output `dist`.
  No base path is needed there.

## Project structure

```
src/
  components/   Navbar, Hero, Foundations, Demo, Lessons, LessonDialog,
                Recommender, Approaches, Problems, Roadmap, Faq, AboutCta, Footer
  data/         learn.js (all site content), lessonContent.js (lesson bodies)
  index.css     design tokens, shell layout, animations
public/         favicon and icon sprite
```

## Design notes

- Palette: warm paper `#F2EEE2`, ink `#0F1A2B`, cobalt `#1E3BE0`, coral `#FF5B35`.
- Type: Bricolage Grotesque (display) and Instrument Sans (body), loaded from Google Fonts.
- Authors: Aditya Suryawanshi & Mona Karale.
