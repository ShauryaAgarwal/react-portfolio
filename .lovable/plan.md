## Vision

A single, dark, papery-engineered page. Serif display type for soul, monospace for engineer credibility, fine silk-thread SVG lines weaving sections together, subtle particle drift, glassy depth. Every section is a self-contained "card-of-thought" connected by the thread — not a story-scroll, but a coherent atlas of you.

## Visual identity (locked first)

- **Palette** (dark only, oklch tokens in `src/styles.css`)
  - `background` near-black ink, faint warm paper grain overlay
  - `foreground` warm off-white
  - `primary` cool silk silver, `accent` muted gold-thread for highlights
  - `muted` slate-ink; thin 1px hairline borders everywhere
- **Type**
  - Display: Instrument Serif or Cormorant (italic for emphasis moments)
  - Body: Inter / Geist
  - Mono: JetBrains Mono for tags, coords, terminal lines
- **Motion language**
  - Silk-thread SVG that draws on scroll, weaving between section anchors
  - Section reveals: blur-in + 8px rise, 400ms, staggered
  - Cursor leaves a faint thread trail (desktop only)
  - Respects `prefers-reduced-motion`

## Page architecture (single page, anchored nav)

```text
┌─ Nav (floating glass pill, section dots) ───────────────┐
│                                                          │
│  1. HERO            full-bleed portrait, animated serif  │
│                     name, monospace role ticker, scroll  │
│                     cue, drifting particles              │
│                                                          │
│  2. ABOUT           two-column: portrait card + prose    │
│                     with pull-quote, "now" chip strip    │
│                                                          │
│  3. EXPERIENCE      vertical timeline, sticky year rail, │
│                     expandable role cards                │
│                                                          │
│  4. PROJECTS        bento grid (3 featured + carousel),  │
│                     hover = subtle video/gif preview     │
│                                                          │
│  5. SKILLS          WebGL constellation: clusters AI /   │
│                     Data / Security / Fullstack; hover   │
│                     node → tooltip + connecting threads  │
│                                                          │
│  6. EDUCATION       separate, compact: GT card + relevant│
│                     coursework chips + honors            │
│                                                          │
│  7. WRITING/LINKS   small strip: résumé PDF, GitHub,     │
│                     LinkedIn, Scholar, etc.              │
│                                                          │
│  8. CONTACT         form (Lovable Cloud) + direct email, │
│                     silk-thread terminates here          │
│                                                          │
│  Footer             monospace, build hash, year          │
└──────────────────────────────────────────────────────────┘
```

## Build order (tree, not line)

**Phase 1 — Foundation & final visuals (ship-ready shell)**

1. Design tokens in `src/styles.css` (palette, radii, shadows, paper-grain bg, hairline borders, thread color).
2. Fonts wired via `<link>` in `__root.tsx` head, registered in `@theme`.
3. Layout primitives: `Section`, `SectionHeading`, `HairlineCard`, `MonoTag`, `ThreadDivider`.
4. Global motion: scroll-reveal hook, reduced-motion guard, cursor thread.
5. Nav: floating glass pill with section dots, scroll-spy, mobile drawer.
6. Hero shell with photo placeholder, animated serif name, mono role ticker, particle layer, scroll cue.
7. Silk-thread SVG that traces the page (a single `<path>` measured against section refs, drawn on scroll).
8. Section shells 2–8 with finalized layout, spacing, headings, placeholder copy — all responsive, all motion-correct.
9. Skills constellation: react-three-fiber scene, instanced nodes, lines between cluster centroids, raycast hover.
10. Contact form UI complete (validated with zod + react-hook-form).
11. Lovable Cloud: `contact_messages` table + RLS + server function to insert; toast on success.
12. SEO: per-page `head()` meta, og tags, JSON-LD `Person`.

After Phase 1 the site is production-quality with placeholders. Then:

**Phase 2 — Content drop-ins (iterative, no structural change)**

- Real portrait + about copy
- Real timeline entries
- Real project cards (image/video, links, stack chips)
- Real skill nodes + weights
- Education details, honors, coursework
- Résumé PDF + social URLs
- Custom og:image

## Technical proposal

- **Stack**: TanStack Start (existing), Tailwind v4 tokens, shadcn primitives where useful, `framer-motion` for choreography, `@react-three/fiber` + `@react-three/drei` for the constellation, `react-hook-form` + `zod` for the form.
- **Routing**: single route `/` with anchored sections; nav uses hash scroll with smooth behavior + scroll-spy via `IntersectionObserver`. (Hash anchors are acceptable here because the brief explicitly requires single page; SEO covered by rich head() + JSON-LD.)
- **Backend (Lovable Cloud, enabled in Phase 1 step 11)**:
  - `contact_messages(id, name, email, message, created_at)` with RLS — anon `INSERT` only, no select.
  - Server function `submitContactMessage` via `createServerFn` with zod validation + length caps + basic rate-limit guard.
- **Performance**: constellation lazy-mounted via `<ClientOnly>` + `IntersectionObserver`; particles canvas paused off-screen; images as `<img loading="lazy">`; WebGL disabled under `prefers-reduced-motion`.
- **Responsiveness**: mobile = stacked, nav collapses to bottom dock, constellation degrades to a static SVG cluster diagram.
- **Accessibility**: focus-visible rings on thread color, semantic landmarks, alt text, keyboard-reachable timeline cards, form labels.

## Out of scope for Phase 1 (explicit)

- Multi-route detail pages
- Light theme
- Real content (handled in Phase 2)
- Custom 3D portrait / hand-modeled scenes (kept to particles + constellation)

Approve and I'll execute Phase 1 end-to-end, then hand back a content checklist for Phase 2 drop-ins.