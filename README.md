# Mr. Pattanakorn's Portfolio


![Vercel Deploy](https://vercel.com/button)
![CI](https://github.com/MrPatt025/portfolio/actions/workflows/ci.yml/badge.svg)

A professional, bilingual (English/Thai), 3D interactive, and production-ready developer portfolio website built with Next.js, TypeScript, TailwindCSS, ShadCN/UI, React Three Fiber, Drei, and Framer Motion.

## Features

- 3D interactive hero section (React Three Fiber, Drei, GLSL shaders)
- Bilingual (English/Thai) with persistent language toggle
- Modern glassmorphism, neon gradients, and dark mode first
- Fully responsive, accessible, SEO meta/OG/structured data, and Lighthouse/axe CI tested
- Animated UI (Framer Motion), micro-interactions, and page transitions
- Dynamic projects showcase (auto-load from JSON, easy to add new projects)
- Contact form with validation and animated interactions
- Progressive enhancement for low-end devices (2D fallback)
- WCAG 2.1 AA accessibility, skip-to-content, focus trap, ARIA live, keyboard navigation, and screen reader support

## Tech Stack

- Next.js (App Router, TypeScript)
- TailwindCSS + ShadCN/UI
- React Three Fiber + Drei
- Framer Motion

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### 3. Build for production

```bash
npm run build
```

### 4. Deploy

- Vercel (recommended): [https://vercel.com/import](https://vercel.com/import)
- GitHub Pages: See Next.js docs for static export

## Assets

- Place 3D models in `/public/models`
- Place images in `/public/images`
- Place custom shaders in `/src/shaders`

---

## Contributing

Contributions are welcome! Please open an issue or pull request. For major changes, open an issue first to discuss what you would like to change.

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a pull request

---

## Accessibility & SEO

- All interactive elements are keyboard accessible
- Skip-to-content, focus trap, ARIA live region for announcements
- SEO meta tags, Open Graph, Twitter Card, and JSON-LD structured data
- Automated accessibility tests (axe-core, Lighthouse CI)

---

## Usage Notes

- To add a new project, edit `src/data/projects.json` (no code changes needed)
- For 3D assets, place models in `/public/models` and reference in your project JSON
- For i18n, use the language toggle in the navbar (EN/TH)

---

## License

MIT
