# CAPTAN — Editorial Design System v2.0 (Linear · Vercel · Apple · Aceternity Standard)

## Core Visual Philosophy
- **Restraint over decoration:** Fewer colors, sharper contrast, deliberate whitespace (`clamp(88px, 10vw, 148px)` between sections).
- **Typography leads every viewport:** Monumental display headlines (`Plus Jakarta Sans` + `Instrument Serif Italic`) paired with generous `16px` `Inter` copy and `JetBrains Mono` tabular metrics.
- **No pill/box clutter:** Structural `1px` hairlines (`rgba(255,255,255,0.08)` / `rgba(9,9,11,0.08)`) replace rounded pill spam and electric-blue button overload.
- **Purposeful Aceternity UI Motion:** `Floating Navbar`, SVG `Spotlight`, SVG `Background Beams`, `Text Generate Effect`, `Bento Grid` + `Glowing Effect`, `Apple Cards Carousel`, `3D Card Effect`, `Sticky Scroll Reveal`, and `Animated Tabs` — ported cleanly in zero-build Vanilla HTML/CSS/JS for `< 0,8 s` DSGVO-compliant performance.

## Tokens (`assets/brand-tokens.css`)
- **Surfaces:** `#09090B` (Obsidian), `#111114` (Zinc Elevated), `#141418` (Card), `#F7F7F5` (Warm Paper), `#FFFFFF` (Pure Surface)
- **Ink:** `#FAFAFA` / `#A1A1AA` (Dark mode) · `#09090B` / `#52525B` (Light mode)
- **Controlled Accent:** `#2563EB` (Brand mark & active optical focus only; primary dark CTAs are crisp `#FAFAFA` with `#09090B` text; primary light CTAs are `#09090B` with `#FAFAFA` text)
- **Radii:** `6px` (`--radius-sm`), `10px` (`--radius-md`), `16px` (`--radius-lg`), `999px` (`--radius-pill` — navbar & micro status only)
- **Breakpoints Verified:** `1920px`, `1440px`, `1024px`, `768px`, `390px`, `360px`
