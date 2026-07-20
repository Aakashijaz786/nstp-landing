# NSTP × AKD Group — Landing Page (standalone)

A self-contained React landing page for the NSTP × AKD Group defense-tech
incubation program. Fully independent — no backend, no external UI libraries.

## The important files

Only **two files** contain the actual page. Everything else is standard
build scaffolding.

| File | Purpose |
|------|---------|
| `src/App.jsx` | Defines the route. |
| `src/IncubationLandingPage.jsx` | The **entire** page — markup, logic, data, and CSS, all in one file. |

To integrate into another project, copy `src/IncubationLandingPage.jsx` and
register it as a route (exactly what `src/App.jsx` shows). All styling is
embedded and scoped under `.nstp-root`, so it will not clash with existing
styles, and no CSS framework is required.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (e.g. http://localhost:5173).

## Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build locally
```

## The application form

The "Ready to apply?" form submits to whatever URL is set at the top of
`src/IncubationLandingPage.jsx`:

```js
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/your-form-id';
```

- Leave the placeholder → **demo mode** (form validates and shows the success
  screen but sends nothing).
- Paste a real endpoint (Formspree, Getform, or your own backend API) → the
  form POSTs the submission there as JSON. No other code changes needed.

## Deploy

This is a static Vite site — deploy `dist/` (or point the host at this repo)
on Vercel, Netlify, GitHub Pages, etc. On Vercel/Netlify the default build
command `npm run build` and output dir `dist` work out of the box.
