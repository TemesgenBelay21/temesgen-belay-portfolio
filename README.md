# Temesgen Belay — Portfolio

Personal portfolio of Temesgen Belay, Software Engineer. React, Vite and plain CSS, deployed on Vercel.

## Run it

```bash
npm install
npm run dev      # development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Where things live

```
src/
├── assets/images/        profile photos, logos, certificates, project screenshots
├── components/
│   ├── layout/           Navbar, Footer, ScrollProgress, ScrollToTop
│   ├── common/           reusable pieces (Button, Reveal, HandwrittenName, ProjectShowcase,
│   │                     SkillTiles, LearningRows, CertificateGallery, ContactRows, ...)
│   └── sections/         the sections that make up the Home page
├── data/                 ALL content: site, projects, skills, experience, education
├── hooks/                usePageTitle
├── pages/                one file per route
└── styles/global.css     the only stylesheet
```

## Changing content

Text lives in `src/data/`; pages only display it.

- **Add a project:** put a screenshot in `assets/images/projects/`, import it in `data/projects.js`, add one object. Empty fields (`features`, `tech`, `live`, `repo`) are not shown. `featured: true` puts it on Home.
- **Contact details:** `data/site.js` (`contactLinks`). `homeContactIds` and `footerContactIds` choose where each appears.
- **Certificates and logos:** `data/education.js`.

## Motion

Plain CSS plus small React components. Everything respects `prefers-reduced-motion`.
The hero name is written by `HandwrittenName` and replays whenever the hero scrolls back into view.

## Deploy on Vercel

Framework preset: Vite. Build command `npm run build`, output directory `dist`. `vercel.json` rewrites every route to `index.html`, so direct links such as `/projects` work.
