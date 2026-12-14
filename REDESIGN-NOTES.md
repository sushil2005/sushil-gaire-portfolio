# Portfolio redesign — preview build (NOT deployed)

Same stack as the original: plain HTML + CSS + vanilla JS. No build step.
Entry points are unchanged: `index.html`, `style.css`, `script.js`, `my photo.jpeg`, `assets/`.

## Run locally
ES modules need http (not file://). Either:

    npx vite            # hot reload while editing
    python3 -m http.server 8000

## What is new
- `js/data.js`   – skills, projects, certificates, role list (text copied verbatim from the old script.js)
- `js/hero3d.js` – Three.js hero scene (lazy-loaded; page works even if WebGL fails)
- `vendor/`      – Three.js r170 and Font Awesome 6.5.2, self-hosted (no CDN dependency)
- `fonts/`       – Instrument Serif, Inter Tight, JetBrains Mono, self-hosted

## Things to decide before going live
1. Email shown on the site is `sushilgaire61@example.com` (as in the original). `example.com` is a placeholder domain.
2. The contact form validates but still only simulates sending (as in the original). EmailJS keys are not set.
3. There is no resume/CV file in the project, so no resume button was added.
4. Every GitHub button links to the profile `https://github.com/sushil2005`, not to per-project repos.
5. Project covers are decorative artwork. The project had no screenshots to preserve.
