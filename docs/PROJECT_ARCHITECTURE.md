# Project Architecture

PhiBrain Premium Evolution is a Next.js 15 App Router site built as a modular production front end.

## Structure

- `/app`: App Router entry points, metadata and global styles.
- `/components`: Shared layout, providers and reusable UI primitives.
- `/features`: Page sections and domain-specific experiences.
- `/features/three`: React Three Fiber logo-brain scene.
- `/hooks`: Client hooks for motion and runtime preferences.
- `/lib`: Shared utilities and typed content data.
- `/public/assets`: Publicly served production assets, including the official PhiBrain logo.
- `/docs`: Implementation documentation.

## Runtime Model

The main page composes independent feature sections. Heavy rendering is isolated behind dynamic imports, especially the desktop 3D hero. Providers handle theme state and smooth scrolling globally.

## Key Decisions

- The official `phibrain-logo.png` is used unchanged.
- Mobile avoids the desktop 3D canvas and uses the logo fallback for performance.
- Theme state persists in `localStorage` and initializes from system preference.
- Motion respects `prefers-reduced-motion`.
