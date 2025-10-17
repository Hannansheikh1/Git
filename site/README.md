## NovaWave — Premium IT Agency Website

This project is a cinematic, animation-rich React site built with Vite, showcasing five core services with scroll-based storytelling, parallax, and glassmorphism.

### Run locally

```bash
npm install
npm run dev
```

### Tech

- React 19 + Vite + TypeScript
- Framer Motion (scroll + reveal + gestures)
- Lenis (buttery smooth scrolling)
- three.js/drei preinstalled for future 3D scenes

### Structure

- Global theme and styles: `src/index.css`, `src/components/ThemeProvider.tsx`
- Reusable motion components: `src/components/*`
- Pages: `src/routes/*`

### Performance

- Route-level lazy loading via React.lazy + Suspense
- Scroll animations use GPU-accelerated transforms
- Particles via lightweight Canvas loop
- Use AVIF/WebP, preloading, code-splitting for assets
