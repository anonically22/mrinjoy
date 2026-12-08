# MRINJOY Partners

Official website for **MRINJOY Partners**, an Intellectual Property Law Firm serving startups, creators, and enterprises across India.

## Technology Stack

- **Framework:** React 18 with Vite
- **Routing:** React Router (`react-router-dom`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`) and custom CSS tokens in `src/index.css` and `src/components/sections.css`
- **Motion:** Framer Motion (`framer-motion`) with `prefers-reduced-motion` support
- **Icons:** Lucide React (`lucide-react`)
- **Metadata & SEO:** `react-helmet-async` and generated XML sitemap via `scripts/generate-sitemap.js`

## Project Structure

```text
.
├── index.html                  # Document shell, Google Fonts, and JSON-LD schemas
├── public/                     # Static assets (favicon.svg, robots.txt, sitemap.xml)
├── scripts/
│   └── generate-sitemap.js     # Generates public/sitemap.xml during builds
├── src/
│   ├── App.jsx                 # Route definitions, DisclaimerGate, and full-load LoadingScreen
│   ├── main.jsx                # Application entry point
│   ├── index.css               # Tailwind v4 theme tokens, typography scale, interactive controls
│   ├── components/             # Reusable UI, navigation, loader, hero, process, and footer components
│   ├── data/                   # Editorial blog posts dataset
│   ├── layouts/                # Shared layouts for practice area and regional service pages
│   ├── pages/                  # Route pages including legal policies, Sitemap, and Contact
│   ├── seo/                    # SEOHead and schema.org structured data configuration
│   └── utils/                  # Client-side rate limiter utility
├── design.md                   # Final design system specification (gitignored)
└── reference/                  # Archived planning notes and historical drafts (gitignored)
```

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Build production assets into `dist/` and regenerate `public/sitemap.xml` |
| `npm run preview` | Serve the production `dist/` bundle locally |
| `npm run lint` | Run ESLint across the repository |
| `npm run sitemap` | Regenerate `public/sitemap.xml` |

## Routes

- **Core:** `/`, `/about`, `/practice-areas`, `/process`, `/faq`, `/contact`
- **Practice Areas:** `/trademark`, `/patent`, `/copyright`, `/design`, `/ip-consultation`, `/web-development`, `/trademark-registration-kolkata`
- **Editorial & Credits:** `/blog`, `/blog/:slug`, `/developer`
- **Legal & Directory:** `/privacy-policy`, `/cookie-policy`, `/terms-of-service`, `/disclaimer`, `/sitemap`
