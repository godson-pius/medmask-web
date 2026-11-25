# Medmask Web — Awareness Website

> **"Anonymous healthcare for the questions you're afraid to ask."**

The official web awareness experience for **Medmask**, built with **Next.js 16 (App Router + Turbopack)**, **React 19**, **Tailwind CSS v4**, and **TypeScript**.

---

## Highlights

- **Full-Viewport Non-Scrolling Spatial UI**: Designed as a full-height, full-width interactive dashboard (`xl:h-screen xl:overflow-hidden`) on desktop with smooth in-place section transitions (**Overview**, **Privacy**, **Guides**, **Clinicians**) and responsive mobile/tablet adaptation.
- **Medmask Brand Design System**: Styled in Medmask's official **Indigo (`#2A318A`)** and **Teal (`#0FA794` / `#12B5A6`)** with self-hosted **Urbanist** (`400`–`800`) via `next/font/local`.
- **Light & Dark Themes**: Built-in navbar theme toggle switching seamlessly between the crisp `#F5F7FA` light canvas and the obsidian-slate `#0B1218` dark theme.
- **3D Medical Centerpiece**: Translucent crystalline Medmask shield-and-heart render paired with floating glass callout chips, live privacy index sparkline, and asymmetric bento cards.
- **Production SEO & Metadata**:
  - Custom Medmask favicons (`app/icon.png`, `app/apple-icon.png`)
  - Open Graph, Twitter cards, canonical URLs, and light/dark `viewport.themeColor`
  - JSON-LD structured data (`MedicalOrganization` + `WebApplication`)
  - Automatic `/robots.txt`, `/sitemap.xml`, and `/manifest.webmanifest`

---

## Project Structure

```text
web/
├── app/
│   ├── fonts/               # Self-hosted Urbanist .ttf weights (400-800)
│   ├── globals.css          # Tailwind v4 + Urbanist theme & transitions
│   ├── icon.png             # Branded Medmask favicon
│   ├── apple-icon.png       # Apple touch icon
│   ├── layout.tsx           # Root layout, SEO metadata, JSON-LD, font loading
│   ├── manifest.ts          # PWA web app manifest
│   ├── page.tsx             # Main awareness page entry
│   ├── robots.ts            # Search engine crawl rules
│   └── sitemap.ts           # XML sitemap
├── components/
│   └── MedmaskAwareness.tsx # Full-viewport multi-section spatial UI + dark mode
└── public/
    ├── medmask-3d-hero.jpg  # 3D translucent medical glass centerpiece
    ├── medmask-spark.png    # Transparent 3D Medmask emblem
    ├── hero-backdrop.jpg    # Dark architectural medical backdrop
    └── logo.png             # Full Medmask logo
```

---

## Running Locally

```bash
cd web

# Install dependencies
npm install

# Start development server
npm run dev

# Typecheck & lint
npx tsc --noEmit
npm run lint

# Production build
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Set `NEXT_PUBLIC_SITE_URL` in your environment when deploying to customize canonical, Open Graph, and sitemap URLs.
