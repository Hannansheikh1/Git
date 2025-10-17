# Animation, Motion & Performance Specs

## Global Motion Principles
- Easing: use cubic-bezier(0.22, 1, 0.36, 1) for most entrances; spring for hovers
- Duration: 0.6–0.9s for section reveals; 0.2s for hovers; 0.8s for page transitions
- Stagger: 20ms for character reveals; 60–90ms for card lists
- 60fps target: transforms/opacity only; avoid expensive layout thrash

## Components
- ScrollProgress: transforms scaleX via Framer Motion, spring dampening 30
- Cursor: dot follows pointer; ring interpolates at 15% per frame; mix-blend difference
- Preloader: overlay slides up with same easing; spinner rotates 2s infinite
- AnimatedText: character-by-character reveal using Framer stagger; clamp font sizes
- MagneticButton: pointer attraction up to 24px; reset on leave; tap scale 0.98
- TiltCard: perspective(900px) rotateX/rotateY with mouse; spring hover and glass
- Parallax: useTransform(scrollY * speed) with speeds -0.05 to -0.2
- CaseStudyCarousel: drag="x" with constraints; cards lift on hover

## Page Sections
- Hero: gradient blobs breathing 6–8s; canvas particles drift 0.3px/frame; AnimatedText
- Services: grid cards tilt and lift; reveal on viewport enter
- Capabilities: parallax stacks with subtle speeds for depth
- Portfolio: draggable carousel on home; masonry list on portfolio route
- About: team cards tilt with parallax backgrounds (placeholder)
- Contact: split-screen, animated background blobs and glass overlay

## Transitions
- Route transition (future): fade/slide 80px, 0.8s, shared easing
- Section dividers: radial gradients; consider SVG waves for organic curves

## Performance & Implementation Notes
- Prefer will-change: transform for animated elements
- Keep paint areas minimal; prefer transforms to box-shadow for heavy motion
- Use Suspense and route-level lazy loading; code-split heavy 3D if added
- Optimize media: AVIF/WebP, responsive sources, preload critical hero font
- Avoid layout-triggering JS in tight loops; rely on Framer/RAF transforms
- Reduce Framer Motion prop churn; memoize components where possible
- Use Lenis with lerp ~0.08 for smoothness; avoid too high wheel multiplier
