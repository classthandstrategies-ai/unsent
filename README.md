# Unsent

A private, fully-local PWA for writing the letters you never sent — for closure, not delivery.

[![CI](https://github.com/classthandstrategies-ai/unsent/actions/workflows/ci.yml/badge.svg)](https://github.com/classthandstrategies-ai/unsent/actions/workflows/ci.yml)
<!-- TODO: Vercel deploy badge — replace after first deploy -->

[![Vercel](https://img.shields.io/badge/vercel-TODO-black?logo=vercel)](TODO)

## Screenshot

<!-- Add a screenshot or GIF here: docs/screenshot.png -->

## Live demo

<!-- TODO: replace with the real deployed URL after deploy -->

TODO — live demo link coming soon.

## Features

- Write a letter to anyone — or to no one. The recipient name is always optional.
- Keep a letter in a private, local archive, or let it go with a slow, cathartic dissolve.
- The archive only ever shows the date and who it was for — never the words inside, until you open it.
- Released letters are never saved. When you let one go, it is gone.
- Warm dark mode, a serif writing surface, and calm, unhurried transitions.
- Installable as a PWA — works offline, lives on your device.
- No accounts, no cloud, no tracking. Everything stays on your device.

## Tech stack

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) (via the `@tailwindcss/vite` plugin — no config file)
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/)
- [framer-motion](https://www.framer.com/motion/)

## Prerequisites

- [Node.js](https://nodejs.org/) >= 18

## Installation

```bash
git clone https://github.com/classthandstrategies-ai/unsent.git
cd unsent
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Environment variables

None. Unsent requires **no environment variables** — the app is fully local and
stores everything on your own device. See [`.env.example`](.env.example).

## Usage

- **Write** — from the landing screen, choose _Write a letter_. Optionally say who
  it is for (first name only), then write freely on the blank page.
- **Keep** — when you are done, choose _Keep it_ to save the letter to your private
  archive on this device.
- **Let it go** — choose _Let it go_ to watch the words dissolve into ash. A released
  letter is never saved.
- **Reread** — open _Your letters_ to revisit anything you kept. You can reread a
  letter later, or let it go then.
- **Archive** — rows show only the date and who the letter was for. The words stay
  hidden until you open the letter.

### Install as a PWA

In a supported browser (Chrome, Edge, Safari on iOS), open the app and use the
browser's **Install** / **Add to Home Screen** option. Unsent then runs in its own
window and works offline.

## Project structure

```
unsent/
├── public/                 # static assets / PWA icons
├── src/
│   ├── components/         # Landing, Writer, ReleaseChoice, DissolveAnimation,
│   │   │                   #   Archive, LetterView, PrivacyNote
│   ├── hooks/
│   │   └── useLetters.js    # letters state + persistence
│   ├── lib/
│   │   └── storage.js       # localStorage read/write helpers
│   ├── App.jsx              # view state machine
│   ├── main.jsx             # React entry
│   └── index.css            # Tailwind v4 + theme tokens
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/classthandstrategies-ai/unsent)

Vercel is the optimized target for Unsent (the included [`vercel.json`](vercel.json)
wires up the SPA build and PWA routing). Netlify works too — point it at the
`npm run build` command and the `dist` output directory.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## License

[MIT](LICENSE) — © 2026 [Your Name] _(update the holder name in `LICENSE`)_.

## Credits

- [Lora](https://fonts.google.com/specimen/Lora) via Google Fonts — the writing typeface.
- [framer-motion](https://www.framer.com/motion/) — view and letter transitions.
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) — manifest and service worker.
