# Manasa Rubini G M K — Personal Portfolio

A refined, responsive, accessible personal portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Motion for React**, **Lucide React**, and **React Three Fiber / Drei**.

## Design Direction

Crafted in a warm editorial light palette (`#FAF9F6` alabaster, `#FFFFFF` cards, `#111827` charcoal ink, `#1E3A5F` deep sapphire accent, and subtle champagne bronze highlights) designed to harmonize naturally with formal studio portraiture. Includes a refined **Midnight Slate** dark mode toggle in the navigation bar.

## Key Features

- **Editorial Hero** with `Manasa Rubini` on one crisp line and `G M K` on the second line, DevFusion 3.0 IIT Bombay badge, `Instrument Serif` tagline, clean unobstructed portrait frame, and ultra-subtle ambient 3D orbital rings
- **Sticky Glass Navigation** with active section tracking, smooth scrolling, mobile drawer, keyboard accessibility, and light/dark theme switcher
- **Beyond the Code (About)** with academic context, personal philosophy, highlight cards, and honest resume download verification
- **Milestones That Matter (Achievements)** highlighting 1st Place at DevFusion 3.0 (IIT Bombay) and SRM Urban Mobility 2026 Finalist recognition
- **Selected Work (Projects)** with category filtering and dedicated case-study routes (`/projects/:slug`)
- **My Technical Universe (Skills)** with interactive category filtering and zero fabricated skill percentages
- **The Learning Journey (Education)** vertical timeline
- **Continuous Learning (Certifications)** cards for NPTEL and Microsoft Learn credentials
- **Contact Section** with copy-to-clipboard email, direct social links, and an accessible validated contact form supporting real endpoints (e.g., Formspree) with honest fallback behavior

## Getting Started

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Updating Content & Assets

All portfolio content lives in `src/data/`:

| File | Purpose |
| --- | --- |
| `src/data/personalInfo.js` | Name, bio, contact details, portrait, resume path, and form endpoint |
| `src/data/projects.js` | Project cards, details, statuses, tech stack, screenshots, and links |
| `src/data/skills.js` | Skill categories and technologies |
| `src/data/achievements.js` | Awards, recognitions, and optional certificate/event images |
| `src/data/education.js` | Academic timeline entries |
| `src/data/certifications.js` | Certifications, issuers, recognition badges, and optional verification links |

### Resume PDF
Place your resume at `public/resume/Manasa_Rubini_Resume.pdf`.

### Project Screenshots & Links
Place images in `public/projects/` and set `screenshot`, `githubUrl`, and `liveUrl` in `src/data/projects.js`.

### Contact Form Backend
Copy `.env.example` to `.env` and add `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/yourFormId`.

### Deploying
Preconfigured for **Vercel** (`vercel.json`) and **Netlify** (`netlify.toml`). Before publishing, replace `YOUR_DOMAIN_HERE` in `index.html`, `public/robots.txt`, and `public/sitemap.xml`.
