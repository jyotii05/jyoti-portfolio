# Jyoti Nagesh Jadhav — Portfolio

🌐 **Live Portfolio:** https://jyoti-jadhav.vercel.app


React + Vite. No UI or animation libraries. "Multiverse" design: deep-space background with a warp starfield, portals, holographic cards and glitch titles. Dark background with soft pastel accents (the opening animation keeps its brighter deep-space colours). The orbit button in the nav jumps between three pastel realities (Lavender, Peach, Mint). Type is Orbitron, Space Grotesk and Space Mono (Google Fonts). Earlier designs are saved in `old-design-backup/` (`v3-glass/` is the previous layout).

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
| Resume | `public/resume/Jyoti-Jadhav-Resume.pdf` (keep the same name). The Resume button in the header opens it in a pop-up drawn with pdf.js, so visitors can read it without downloading; the Download buttons use the same file. |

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

A warp starfield that stretches as you scroll, a portal opening sequence, orbit rings around the portrait, glitching titles, scroll-lit About text, 3D tilt on cards and fade-in reveals. Motion is switched off for visitors who prefer reduced motion on a computer with a mouse; phones and tablets always keep the animations. The effects live in `src/components/Cosmos.jsx`, `Portal.jsx`, `Intro.jsx` and `Effects.jsx`.

## Hidden extras

- `Ctrl + /` (or `Cmd + /`), or the `< / >` in the footer: opens a small terminal. Try `help`.
- `↑ ↑ ↓ ↓ ← → ← →`: shows a small "developer mode" toast.
- Type `jump` in the terminal to change reality.
- Project screenshots are in `public/images/projects/`; set `image` on a project in `src/data/content.js` to change one.
