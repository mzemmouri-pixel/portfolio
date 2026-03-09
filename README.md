# Portfolio — Meryem Zemmouri

> **Live**: [https://portfolio-meryem-zemmouri.vercel.app](https://portfolio-meryem-zemmouri.vercel.app)

Modern, responsive portfolio built with **Astro** and deployed on **Vercel**.

## Project Structure

```
src/
├── components/        # Reusable Astro components
│   ├── Header.astro   # Sticky nav + mobile drawer
│   ├── Hero.astro     # Full-height hero section
│   ├── About.astro    # Numbered about cards
│   ├── Skills.astro   # Technical & soft skills grid
│   ├── Education.astro# Timeline with gradient dots
│   ├── Projects.astro # Project cards with tags
│   ├── Contact.astro  # Info + form (formsubmit.co)
│   ├── Footer.astro   # Three-column footer
│   ├── BackToTop.astro# Floating scroll-to-top button
│   └── AiAssistant.astro # AI chatbot (client-side)
├── data/
│   └── portfolio.ts   # ← Single file to edit for all content
├── layouts/
│   └── BaseLayout.astro # HTML wrapper, global styles
└── pages/
    └── index.astro    # Page entry point
```

## Commands

| Command         | Action                       |
| --------------- | ---------------------------- |
| `npm install`   | Install dependencies         |
| `npm run dev`   | Start dev server at :4321    |
| `npm run build` | Build for production         |
| `vercel --prod` | Deploy to Vercel production  |

## Update Content

Edit **`src/data/portfolio.ts`** — it's the single source of truth.
Sections with empty data are automatically hidden from the site and navigation.

## Stack

- [Astro](https://astro.build) — Static site generator
- [Vercel](https://vercel.com) — Hosting & deployment
- [Lucide Icons](https://lucide.dev) — SVG icons (inline)
- [Vercel Analytics](https://vercel.com/analytics) — Visitor tracking

