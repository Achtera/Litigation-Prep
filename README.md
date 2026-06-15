# Achterberg v. County of Orange — TRO Hearing Prep

A React app built with [Vite](https://vitejs.dev). Two complete themes are
included as separate files — swap between them by editing one line in
`src/main.jsx`.

## Project structure

```
vite-project/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx        ← entry point. Pick a theme here.
    ├── App.Light.jsx   ← "legal brief" light theme (white/cream, dark text)
    └── App.Dark.jsx    ← original dark navy/gold theme
```

## Quick start (terminal / npx commands)

You need [Node.js](https://nodejs.org) installed (v18+). Then, from inside
this `vite-project` folder:

```bash
# 1. Install dependencies (only needed once)
npm install

# 2. Start a local dev server with hot-reload
npx vite
# -> opens at http://localhost:5173

# 3. Build the production bundle (creates dist/)
npx vite build

# 4. Preview the production build locally
npx vite preview
```

`npx vite` runs the Vite CLI without installing it globally — that's the
"npx" pattern: it downloads/uses the version listed in `package.json`
on the fly.

## Switching themes

Open `src/main.jsx`. You'll see:

```js
import App from "./App.Light.jsx";
// import App from "./App.Dark.jsx";
```

To switch to the dark theme, comment the first line and uncomment the
second:

```js
// import App from "./App.Light.jsx";
import App from "./App.Dark.jsx";
```

Save the file — if `npx vite` is running, the page hot-reloads instantly.

### Making your own theme

Both `App.Light.jsx` and `App.Dark.jsx` define their entire palette in
one block near the top of the file:

```js
const BG="#faf8f4";const SURF="#ffffff";const SURF2="#f2efe6";
const RED="#a13a2c";const REDL="rgba(161,58,44,0.08)";
const GOLD="#96731f";const GOLDL="rgba(150,115,31,0.12)";
const GREEN="#1f7a45";const GREENL="rgba(31,122,69,0.10)";
const ORANGE="#a8501a";const ORANGEL="rgba(168,80,26,0.10)";
const TEXT="#26303d";const MUTED="rgba(38,48,61,0.55)";const BORDER="rgba(38,48,61,0.12)";
```

Copy one of the two files to e.g. `App.MyTheme.jsx`, change these 14
values, and import it from `main.jsx`. Everything else in the file
references these constants, so the whole UI updates consistently.

## Deploying to Vercel

From inside `vite-project/`:

```bash
npx vercel
```

The first time, it'll ask you to log in (opens a browser) and a few
setup questions — accept the defaults (Vite is auto-detected). It will
build and give you a live URL. For subsequent deploys to the same
project:

```bash
npx vercel --prod
```

That's it — no separate build step needed; Vercel runs `npx vite build`
for you automatically based on the Vite framework preset.

## The "Coach Me" tab — API key

The Coach Me tab calls the Anthropic API directly from the browser. On
first use it will prompt for an API key (from
[console.anthropic.com](https://console.anthropic.com)). The key is
stored only in the visitor's own browser (`localStorage`) and is sent
only to `api.anthropic.com`. If you're sharing this site publicly,
each visitor will need to supply their own key — this app does not
include or proxy a shared key.

## Standalone single-file version

If you don't want to use Node/Vite at all, there are also two
fully self-contained `.html` files (React + Babel bundled inline,
~3.3 MB each) that can be opened directly in a browser or dropped into
any static host:

- `writ-tro-prep-light.html`
- `writ-tro-prep-dark.html`

These are heavier (because they include an in-browser JSX compiler)
but require zero build steps — useful for quickly sharing a single
file or testing on a phone.
