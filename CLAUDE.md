# CLAUDE.md

## Project

Static landing page for Gentleman. Next.js 16, TypeScript, Tailwind CSS v4.

## Commands

```bash
yarn dev              # Dev server
yarn build            # Production build
yarn lint             # ESLint
yarn lint --fix       # Auto-fix lint issues

# Full validation
yarn build && yarn lint
```

---

## Structure

```
src/
├── components/      # All UI components
├── hooks/           # Custom hooks
├── types/           # Shared TypeScript types
├── constants/       # Site-wide constants
└── app/             # Next.js pages
```

---

## Component Rules

| Rule             | Limit         |
| ---------------- | ------------- |
| File length      | 300 lines max |
| Function length  | 50 lines max  |

### One Component Per File

Each component file exports only the component matching its filename:

```tsx
// Button.tsx
// ✅ GOOD - Single component export
export function Button() { ... }

// ❌ BAD - Multiple components in one file
export function Button() { ... }
export function IconButton() { ... }  // Move to IconButton.tsx
function ButtonIcon() { ... }         // Move to ButtonIcon.tsx
```

### Module Folders

When a component has sub-components:

```
components/Hero/
├── index.tsx           # Main component + exports
├── HeroTitle.tsx       # Sub-component
└── HeroAnimation.tsx   # Sub-component
```

### Barrel Exports

Use `index.ts` files to re-export from folders:

```ts
// components/index.ts
export { Hero } from './Hero'
export { Features } from './Features'
export { Footer } from './Footer'
```

```tsx
// ✅ GOOD - Clean imports
import { Hero, Features, Footer } from '@/components'

// ❌ BAD - Verbose imports
import { Hero } from '@/components/Hero'
import { Features } from '@/components/Features'
import { Footer } from '@/components/Footer'
```

---

## Animations

**Performance-first. No heavy animation libraries.**

Use CSS animations + Intersection Observer:

```tsx
// ✅ CSS transitions
<div className="transition-transform duration-300 hover:scale-105" />

// ✅ Intersection Observer for scroll reveals
const { ref, isInView } = useIntersection()
<div ref={ref} className={isInView ? 'animate-fade-in-up' : 'opacity-0'} />

// ❌ AVOID - Heavy libraries
import { motion } from 'framer-motion'  // ~32-50KB gzipped
```

Define animations in globals.css:

```css
@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slide-in-left {
  from { opacity: 0; transform: translateX(-20px); }
  to { opacity: 1; transform: translateX(0); }
}
```

---

## Theme System

**NEVER hardcode colors. Use theme variables from globals.css.**

> **Exception:** SVG icon/logo files may use hardcoded brand colors (e.g. `fill="#9945FF"`) when they represent exact, non-tokenizable brand values.

```tsx
// ❌ BAD
<div className="bg-[#1a1a1a] text-[#ffffff]">

// ✅ GOOD
<div className="bg-section-fill-1 text-typo-active">
```

### Theme Classes

| Category   | Classes                                                     |
| ---------- | ----------------------------------------------------------- |
| Background | `bg-base-1`, `bg-base-2`, `bg-bg-1`, `bg-section-fill-1`    |
| Text       | `text-typo-active`, `text-typo-sec`, `text-typo-kicker`     |
| Borders    | `border-stroke-main`, `border-active-stroke-1`              |
| Buttons    | `bg-btn-default`, `bg-btn-100`, `bg-special-btn-light`      |
| Success    | `text-green-main`, `bg-green-main`                          |
| Error      | `text-red-main`, `bg-red-main`                              |
| Indigo     | `bg-indigo-600`, `text-indigo-400`                          |

---

## Performance

### Rendering Strategy

Next.js App Router uses **Static Generation (SSG)** by default.

- Pages are pre-rendered at build time
- No server needed at runtime = fastest possible load
- Interactive components (`'use client'`) hydrate on the client after load

**SSG + Client Components = best of both worlds:**
- Initial HTML loads instantly (static)
- Tabs, accordions, forms become interactive after hydration
- No SSR server needed

### Bundle Size

- No unnecessary dependencies
- Prefer CSS over JS for animations
- Use Next.js Image for all images

### Images

```tsx
// ✅ GOOD
import Image from 'next/image'
<Image src="/hero.webp" alt="Hero" width={800} height={600} priority />

// ❌ BAD
<img src="/hero.png" alt="Hero" />
```

### Lazy Loading

Use `next/dynamic` for heavy components below the fold:

```tsx
import dynamic from 'next/dynamic'

// Heavy section - loads when needed
const Testimonials = dynamic(() => import('@/components/Testimonials'), {
  loading: () => <div className="h-96 animate-pulse bg-base-1" />,
})

// Browser-only component (maps, charts, etc.)
const MapWidget = dynamic(() => import('@/components/MapWidget'), {
  ssr: false,
})
```

**When to use:**
- Sections below the fold (not visible on initial load)
- Heavy third-party components
- Components using browser-only APIs

### Fonts

Using `next/font` for optimized font loading (configured in layout.tsx):

| Usage | Font | Class |
|-------|------|-------|
| Default (body) | iMuch | (none needed) |
| "EXECUTE" logo | Jost | `font-display` |
| UI / demo components | IBM Plex Sans | `font-ibm-plex` |
| Sans fallback | Geist Sans | `font-sans` |
| Code | Geist Mono | `font-mono` |

```tsx
// Default - uses iMuch automatically
<p>Body text</p>

// Jost for branding
<span className="font-display">EXECUTE</span>

// IBM Plex Sans for UI / demo components
<div className="font-ibm-plex">Demo content</div>

// Monospace for code
<code className="font-mono">const x = 1</code>
```

- Fonts are self-hosted via `next/font` (no external requests)
- Local fonts (iMuch) in `src/fonts/`
- Google fonts (Jost, Geist, IBM Plex Sans) loaded automatically

### Code Splitting

- **Server Components** (default) = zero JS shipped to client
- Only add `'use client'` when you need interactivity
- Heavy libraries → dynamic import

---

## TypeScript

No `any`:

```typescript
// ❌ BAD
const data: any = response

// ✅ GOOD
const data: Props = response
```

---

## Next.js

### Server vs Client Components

```tsx
// Server Component (default)
export default function Section() {
  return <section>Static content</section>
}

// Client Component - only when needed
'use client'
export default function Interactive() {
  const [state, setState] = useState()
  return <button onClick={() => {}}>Click</button>
}
```

**Use `'use client'` only for:** hooks, browser APIs, event handlers.

---

## DO ✅

- Run `yarn build` after changes
- Keep components under 300 lines
- Use theme CSS variables
- Use Next.js Image
- Server Components by default

## DON'T ❌

- Add heavy animation libraries
- Hardcode colors
- Use `any` type
- Skip image optimization
