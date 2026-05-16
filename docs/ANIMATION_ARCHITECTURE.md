# Animation Architecture

## Libraries

- Framer Motion handles component entrance, hover and state transitions.
- GSAP ScrollTrigger powers the pinned storytelling sequence.
- Lenis provides smooth wheel scrolling.
- React Three Fiber drives the hero 3D interaction.

## Principles

- Motion supports comprehension, not decoration.
- Expensive animation is limited to desktop surfaces.
- GPU-friendly transform and opacity transitions are preferred.
- `prefers-reduced-motion` disables Lenis and skips scroll pinning.

## Storytelling Sequence

The process section pins a stage and updates active steps as the user scrolls through discovery, shaping, building and growth.
