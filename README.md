# Unsent

A private, fully-local space for writing the letters you never sent — for closure, not delivery.

[![CI](https://github.com/classthandstrategies-ai/unsent/actions/workflows/ci.yml/badge.svg)](https://github.com/classthandstrategies-ai/unsent/actions/workflows/ci.yml)
[![Vercel](https://img.shields.io/badge/vercel-deployed-black?logo=vercel)](https://unsent-gamma.vercel.app)
[![License: MIT](https://img.shields.io/github/license/classthandstrategies-ai/unsent)](LICENSE)
[![React](https://img.shields.io/badge/react-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/tailwindcss-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

## What is this

Unsent is a small, single-page app for writing letters that are never meant to be sent.
You write to someone, or to no one — the recipient is always optional — and then you
choose to either keep the letter in a private archive on your own device, or let it go
and watch it dissolve. Nothing is ever transmitted anywhere: there is no backend, no
account, and no analytics. Everything lives in your browser's `localStorage`.

## Live demo

[https://unsent-gamma.vercel.app](https://unsent-gamma.vercel.app)

## Features

- Write a letter to anyone — or to no one. The recipient name is always optional.
- Keep a letter in a private, local archive, or let it go with a slow, cathartic dissolve
  animation (falls back to a plain fade if the browser has `prefers-reduced-motion` set).
- The archive only ever shows the date and who a letter was for — never the words inside,
  until you open it.
- Released letters are never saved. When you let one go, it is gone for good.
- Warm dark mode, a serif writing surface (Lora), and calm, unhurried transitions.
- Installable as a PWA — works offline and lives on your device like a native app.
- No accounts, no cloud, no tracking. Everything stays on your device.

## Tech stack

- [React 18](https://react.dev/) — UI
- [Vite 5](https://vitejs.dev/) — dev server and build
- [Tailwind CSS v4](https://tailwindcss.com/) via the `@tailwindcss/vite` plugin (no separate config file)
- [framer-motion](https://www.framer.com/motion/) — view transitions and the dissolve effect
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) — offline support and installability
- [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/) — linting and formatting

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) >= 18

### Installation

```bash
git clone https://github.com/classthandstrategies-ai/unsent.git
cd unsent
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

### Available scripts

| Command               | Description                              |
| --------------------- | ----------------------------------------- |
| `npm run dev`         | Start the local dev server with HMR       |
| `npm run build`       | Build a production bundle to `dist/`      |
| `npm run preview`     | Preview the production build locally      |
| `npm run lint`        | Run ESLint over the project               |
| `npm run format`      | Format the codebase with Prettier         |
| `npm run format:check`| Check formatting without writing changes  |

### Environment variables

None. Unsent requires **no environment variables** — the app is fully local and stores
everything on your own device. See [`.env.example`](.env.example).

## Usage

- **Write** — from the landing screen, choose _write a letter_. Optionally say who it is
  for (first name only), then write freely on the blank page.
- **Keep** — when you are done, choose _keep it_ to save the letter to your private
  archive on this device.
- **Let it go** — choose _let it go_ to watch the words dissolve into ash. A released
  letter is never saved.
- **Reread** — open _your letters_ to revisit anything you kept. You can reread a letter
  later, or let it go then.
- **Archive** — rows show only the date and who the letter was for. The words stay
  hidden until you open the letter.

### Install as a PWA

In a supported browser (Chrome, Edge, Safari on iOS), open the app and use the browser's
**Install** / **Add to Home Screen** option. Unsent then runs in its own window and
works offline.

## Project structure

```
unsent/
├── public/                  # static assets / PWA icons
├── src/
│   ├── components/
│   │   ├── Landing.jsx           # entry screen
│   │   ├── Writer.jsx            # letter-writing surface
│   │   ├── ReleaseChoice.jsx     # keep vs. let-go prompt
│   │   ├── DissolveAnimation.jsx # canvas-based dissolve effect
│   │   ├── Archive.jsx           # list of kept letters
│   │   ├── LetterView.jsx        # single letter, reread or release
│   │   └── PrivacyNote.jsx       # local-only reassurance copy
│   ├── hooks/
│   │   └── useLetters.js    # letters state + persistence
│   ├── lib/
│   │   └── storage.js       # localStorage read/write helpers
│   ├── App.jsx               # view state machine
│   ├── main.jsx               # React entry
│   └── index.css              # Tailwind v4 + theme tokens
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/classthandstrategies-ai/unsent)

Vercel is the target Unsent is built and tested against — the included
[`vercel.json`](vercel.json) wires up the SPA build and PWA routing. Any static host that
can serve a Vite build (`npm run build`, output in `dist/`) with SPA-style rewrites will
work as well.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first for
branch naming and the pull request process.

## Author

Built by [Geetesh Parashar](https://github.com/classthandstrategies-ai), a student at
VIT Bhopal.

## License

[MIT](LICENSE) — © 2026 classthandstrategies-ai

## Credits

- [Lora](https://fonts.google.com/specimen/Lora) via Google Fonts — the writing typeface.
- [framer-motion](https://www.framer.com/motion/) — view and letter transitions.
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) — manifest and service worker.
