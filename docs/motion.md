# Motion architecture

| Concern | Tool | Location |
| --- | --- | --- |
| Scroll-driven reveals and parallax | GSAP + ScrollTrigger | `app/motion/scroll.ts` |
| GSAP registration and preference check | GSAP | `app/motion/gsap.ts` |
| Page and overlay transitions | Motion (`motion/react`) | `app/motion/variants.ts`, `app/components/motion/` |
| Hover, focus and simple transitions | CSS | `app/styles/global.css`, component classes |

## Rules

- ScrollTrigger is registered only in the browser.
- Every animation runs inside a `gsap.context()` that is reverted on unmount.
- `prefersReducedMotion()` gates all GSAP work; `MotionConfig reducedMotion="user"`
  gates Motion. No content is hidden in CSS, so the page is usable with motion
  disabled or JavaScript animation unavailable.
- No scroll hijacking (`scrub` is used only for subtle parallax).
- Three.js / React Three Fiber is deliberately **not** used: no approved 3D
  product use case or mobile performance budget exists yet.
