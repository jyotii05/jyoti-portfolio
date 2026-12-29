# Jyoti Nagesh Jadhav — Portfolio

🌐 **Live Portfolio:** https://jyoti-jadhav.vercel.app


React + Vite. No UI or animation libraries. "Ember" design: ink-black and bone-white with a single fire-orange gradient (#ff4a1c to #ffa13d), light/dark toggle. Type is Bricolage Grotesque, Instrument Serif and JetBrains Mono (Google Fonts). Earlier designs are saved in `old-design-backup/` (`v2-corporate/` is the previous teal layout).

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Replace these files

| What | Where |
| --- | --- |
| Photograph | `public/images/profile.jpg` (square, ~800×800 px, under ~200 KB). Until it exists the hero shows a "JJ" monogram. |
| Resume | `public/resume/Jyoti-Jadhav-Resume.pdf` (keep the same name; the View/Download buttons use it). The current file is a placeholder. |

## Edit content

All text, links, skills, projects, experience, education and certifications live in
`src/data/content.js`. To add a project link, set `github` or `live` on that project; the
buttons only render when a link exists.

## After deploying

In `index.html`, replace `og:url` and `og:image` with full URLs (e.g. `https://your-site.vercel.app/images/profile.jpg`)
so link previews work on LinkedIn and other platforms.

## Deploy to Vercel

Import the folder/repository in Vercel. It detects Vite automatically
(build command `npm run build`, output directory `dist`). No extra configuration is needed.

## Motion

A particle flow-field and cursor-reactive variable-weight name in the hero, scroll-lit About text, ink-flood hover on tiles, a pinned sideways-scrolling Projects section (wide screens only), a custom cursor, magnetic buttons and scramble-on-hover labels. All of it is switched off for visitors who prefer reduced motion. The effects live in `src/components/Effects.jsx`, `FlowField.jsx`, `Loader.jsx` and the `Projects.jsx` scroller.


## Hidden extras

- `Ctrl + /` (or `Cmd + /`), or the `< / >` in the footer: opens a small terminal. Try `help`.
- `↑ ↑ ↓ ↓ ← → ← →`: shows a small "developer mode" toast.
- Project screenshots are in `public/images/projects/`; set `image` on a project in `src/data/content.js` to change one.
