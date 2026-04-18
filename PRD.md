# MirEgal Landing Page — Product Requirements Document

## 1. Project Overview

- **App name (DACH):** MirEgal – Rezept-Planer für Paare
- **App name (Global):** Dunno – Couples Meal Sync
- **Tagline:** "Weil Hunger der schlechteste Verhandlungspartner ist."
- **Value proposition:** MirEgal turns scattered recipe inspiration into a shared plan and one grocery list — without the nightly negotiation.
- **Target audience persona:**
  - **Name:** Lena & Tom
  - **Age:** 30, urban, Berlin/Munich
  - **Job:** Both work full-time; limited energy for dinner logistics
  - **Pain point:** The nightly "what are we eating?" loop. Endless scrolling through saved Reels with no decision. Planning groceries twice. Dinner as a low-stakes but recurring friction point.
  - **Goal:** Agree on meals fast, shop once, cook without drama.
- **Business goal:** Drive app downloads (App Store + Google Play) for DACH launch; secondary: early-access email capture.
- **Success metrics:**
  - Conversion rate target: ≥ 8% visitor → download click
  - Bounce rate target: < 45%
  - Time-on-page target: > 60 seconds
  - Lighthouse performance: ≥ 95, SEO: 100

---

## 2. Competitive Analysis

### Choosy (choosy.de)
- **Design language:** Clean, warm, consumer-grade. Cream/off-white backgrounds with green accents. Heavy social proof (real testimonials with photos, app store ratings prominently displayed). 3-step how-it-works with phone mockups. Stats sprinkled between sections (89%, 2h, >900€).
- **Strengths:** Polished visual execution; strong trust signals (3,009+ ratings); excellent section pacing with alternating layouts; effective use of real user photos.
- **Weaknesses:** Feature-heavy — tries to be everything (AI taste learning, nutrition, budget, sustainability). Positioning is broad household/individual, not couple-specific. Dense page — many scrolling sections.
- **Takeaway:** Borrow the section pacing, stat callout pattern, and testimonial format. Reject the feature density — MirEgal must stay lean.

### ReciMe (recime.app)
- **Design language:** Dark/bold hero, feature-by-feature sections with phone mockups. "World's most popular recipe organizer" — confidence positioning. Clean but feature-forward.
- **Strengths:** Social proof is strong ("Trusted by 10m+ cooks", Drew Barrymore Show press badge). Clear feature screenshots. FAQ section well-structured.
- **Weaknesses:** Solo-user positioning. No couple/shared workflow. "10m+" claim makes it feel like a mass consumer tool, not intimate. Generic "save recipes from anywhere" messaging.
- **Takeaway:** Press/trust badges are effective. Avoid the generic "save from anywhere" headline pattern — every competitor uses it. MirEgal needs to lead with the *couple coordination* angle.

### Deglaze (deglaze.app)
- **Design language:** Minimal, clean, feature-by-feature vertical scroll. Alternating text + phone mockup. "All your recipes. One place." Simple, confidence-first.
- **Strengths:** Very focused, no clutter. Each section has a single phone screenshot and short copy. Strong CTAs with benefit-oriented links.
- **Weaknesses:** Feels functional/utility-like. No emotional resonance. No social proof. No personality in the copy. Cold.
- **Takeaway:** Appreciate the simplicity and focus. Reject the cold, personality-free tone. MirEgal should be warm and witty.

### Paprika (paprikaapp.com)
- **Design language:** Dated, utility-focused. Feature list with basic screenshots. Minimal design investment. Feels like a 2015 app site.
- **Strengths:** Long-standing reputation. Clear feature list.
- **Weaknesses:** Outdated visual design. No mobile optimization evident. No emotional storytelling. Sells separately per platform — friction.
- **Takeaway:** Shows what *not* to do visually. MirEgal must feel modern, mobile-first, and polished.

### Flavorish (flavorish.ai)
- **Design language:** Modern, social-media-import focused. Feature sections with phone mockups. Pricing table. Freemium model. Clean but generic.
- **Strengths:** Clear feature segmentation (save, digitize, meal plan, grocery). Free tier highlighted. User testimonials integrated.
- **Weaknesses:** AI-heavy positioning dilutes focus. Too many features for a landing page. Generic visual style — could be any app.
- **Takeaway:** Social media import is now table-stakes — everyone does it. MirEgal must not lead with import as the differentiator. Lead with the *couple workflow*.

### Whitespace Opportunity
Every competitor is a **solo-user recipe organizer**. None specifically target couples. None have an "agree/match" mechanic. The coordination angle is unclaimed territory. MirEgal should own the **"two people, one decision"** space entirely. The visual identity should feel warm, intimate, and relationship-oriented — not clinical or productivity-tool-like.

---

## 3. Design Inspiration

### Reference: Choosy.de
- **Borrowing:** Section pacing with generous whitespace between blocks. Stat callouts between feature sections. Social proof format (real name, age, city). Dual app store badges with ratings. Overall warm, approachable consumer-app feel.
- **Doing differently:** Cutting feature density by 60%. No nutrition/budget/sustainability sections. Tighter messaging — every section serves the "save → agree → shop" narrative. Warmer color palette (terracotta vs. Choosy's green).

### Reference: HeySame.de
- **Borrowing:** Language toggle pattern (DE/EN). Strong, provocative headline style ("Weil man nicht alleine Tennis spielen kann"). Clean 3-step onboarding flow. Simple feature grid. Minimal footer.
- **Doing differently:** More visual warmth — HeySame is clean but slightly cold. Richer typography (serif headlines). More emotional copy (HeySame is factual; MirEgal should be witty). Phone mockups should feel more premium.

### Design decisions informed by research
- Lead with a provocative, witty German headline (not a feature description)
- Use a serif display font to differentiate from the sans-serif sea of competitors
- Warm, earthy palette to feel intimate and kitchen-adjacent (not SaaS)
- Limit to 7–8 sections maximum (Choosy has ~12 — too many)
- No pricing section (MirEgal is pre-revenue, focus on downloads/waitlist)

---

## 4. Visual Identity

### Typography

**Display / headline font:**
- **Fraunces** — Variable optical-size serif with warmth, character, and a slight quirkiness
- Weights used: 600 (SemiBold) for H2/H3, 700 (Bold) for H1/hero
- Source: `https://fonts.google.com/specimen/Fraunces`
- `@fontsource/fraunces` (npm) or Google Fonts preconnect

**Body font:**
- **DM Sans** — Clean geometric sans-serif with warmth, pairs beautifully with Fraunces
- Weights used: 400 (Regular), 500 (Medium), 700 (Bold)
- Source: `https://fonts.google.com/specimen/DM+Sans`
- `@fontsource/dm-sans` (npm) or Google Fonts preconnect

**Type scale:**

| Level | Mobile | Desktop | Weight | Line-height | Letter-spacing | Font |
|-------|--------|---------|--------|-------------|----------------|------|
| Hero display | 2.5rem (40px) | 4rem (64px) | 700 | 1.08 | -0.02em | Fraunces |
| H1 | 2rem (32px) | 3rem (48px) | 700 | 1.1 | -0.02em | Fraunces |
| H2 | 1.5rem (24px) | 2.25rem (36px) | 600 | 1.2 | -0.01em | Fraunces |
| H3 | 1.25rem (20px) | 1.5rem (24px) | 600 | 1.3 | 0em | Fraunces |
| Body large | 1.125rem (18px) | 1.25rem (20px) | 400 | 1.6 | 0em | DM Sans |
| Body | 1rem (16px) | 1.0625rem (17px) | 400 | 1.6 | 0em | DM Sans |
| Caption | 0.875rem (14px) | 0.875rem (14px) | 500 | 1.5 | 0.01em | DM Sans |
| Label / Eyebrow | 0.75rem (12px) | 0.8125rem (13px) | 700 | 1.4 | 0.1em | DM Sans |

**Example headline in chosen font:**
> *"Weil Hunger der schlechteste Verhandlungspartner ist."* — set in Fraunces Bold, 64px, line-height 1.08, letter-spacing -0.02em, color `--color-text-primary`

### Color System

**Color harmony type:** Analogous warm palette (primary hue at 15° terracotta, adjacent warm tones)

**Rationale:** An analogous warm palette creates a cohesive, inviting feel that says "kitchen" and "home" without being literal. Terracotta is distinctive in a market dominated by greens (Choosy), blues (AnyList), and neutrals (Deglaze). It evokes warmth, earth, cooking, and togetherness.

| Token | HSL | Hex | Usage |
|-------|-----|-----|-------|
| `--color-primary` | hsl(12, 76%, 48%) | #D74A1F | Primary CTAs, active states, key accents |
| `--color-primary-hover` | hsl(12, 76%, 40%) | #B43D19 | CTA hover state |
| `--color-primary-light` | hsl(12, 76%, 95%) | #FDF0EC | Light primary tint for backgrounds |
| `--color-secondary` | hsl(152, 28%, 38%) | #46795E | Secondary accents, success states, balance |
| `--color-secondary-hover` | hsl(152, 28%, 30%) | #37604A | Secondary hover |
| `--color-accent` | hsl(36, 60%, 55%) | #CC9840 | Badges, highlights, warm accent pops |
| `--color-bg` | hsl(40, 33%, 97%) | #FBF9F5 | Page background — warm off-white |
| `--color-bg-alt` | hsl(38, 30%, 93%) | #F3EFE7 | Alternating section background |
| `--color-surface` | hsl(0, 0%, 100%) | #FFFFFF | Cards, modals, elevated surfaces |
| `--color-border` | hsl(36, 15%, 88%) | #E6E0D6 | Subtle borders, dividers |
| `--color-text-primary` | hsl(20, 20%, 16%) | #332722 | Headings, primary body text |
| `--color-text-secondary` | hsl(20, 10%, 40%) | #706259 | Subheadings, secondary copy |
| `--color-text-muted` | hsl(20, 8%, 58%) | #9C918A | Captions, placeholders |
| `--color-text-on-primary` | hsl(0, 0%, 100%) | #FFFFFF | Text on primary-colored backgrounds |
| `--color-success` | hsl(152, 45%, 42%) | #3BA36D | Success feedback |
| `--color-error` | hsl(0, 65%, 50%) | #D42B2B | Error feedback |
| `--color-warning` | hsl(40, 85%, 55%) | #E8AE1A | Warning feedback |

**Dark mode tokens (future):** Define in `[data-theme="dark"]` — invert bg/surface, soften primary to hsl(12, 60%, 60%), lighten text tokens. Not in scope for launch but the CSS variable architecture supports it.

### Spacing & Grid

**Base unit:** 8px

**Section padding:**

| Breakpoint | Vertical | Horizontal |
|------------|----------|------------|
| Mobile (< 768px) | 64px (8 units) | 20px |
| Tablet (768–1023px) | 80px (10 units) | 40px |
| Desktop (≥ 1024px) | 96px (12 units) | 40px |
| Wide (≥ 1400px) | 112px (14 units) | 40px |

**Container max-width:** 1200px (centered with auto margins)

**Column grid:**

| Breakpoint | Columns | Gutter |
|------------|---------|--------|
| Mobile | 4 | 16px |
| Tablet | 8 | 24px |
| Desktop | 12 | 24px |
| Wide | 12 | 32px |

**Component spacing tokens:**

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | Tight inline spacing |
| `--space-2` | 8px | Touch target gaps, icon padding |
| `--space-3` | 12px | Badge/tag padding |
| `--space-4` | 16px | Default component padding |
| `--space-5` | 20px | Card inner padding (mobile) |
| `--space-6` | 24px | Card inner padding (desktop) |
| `--space-8` | 32px | Between components in a section |
| `--space-10` | 40px | Between section title and content |
| `--space-12` | 48px | Between related sections |
| `--space-16` | 64px | Section vertical padding (mobile) |
| `--space-20` | 80px | Section vertical padding (tablet) |
| `--space-24` | 96px | Section vertical padding (desktop) |
| `--space-32` | 128px | Hero extra breathing room |

### Motion & Animation

**Animation philosophy:** Subtle & functional — warm, organic motion that feels like a well-crafted consumer app. Not flashy or tech-demo. Motion should feel like breathing: natural, unhurried, and confidence-inspiring. Think Apple product page, not Awwwards entry.

**Preferred approach:** CSS-only for the self-contained HTML file. No external animation libraries. Use `@keyframes` and CSS transitions. If migrated to Astro + React later, Framer Motion for interactive islands.

**Page load sequence:**
- Hero headline: `fadeInUp`, delay 0ms, duration 600ms
- Hero subtitle: `fadeInUp`, delay 120ms, duration 500ms
- Hero CTA buttons: `fadeInUp`, delay 240ms, duration 400ms
- Hero phone mockup: `fadeIn` + subtle `scale(0.96 → 1)`, delay 100ms, duration 800ms

**Scroll-triggered animations:**
- Trigger: element enters viewport at 80px from bottom
- Effect: `fadeInUp` — `opacity: 0, translateY(24px)` → `opacity: 1, translateY(0)`
- Duration: 400ms
- Easing: `cubic-bezier(0.4, 0, 0.2, 1)`
- Stagger: 80ms between child items within a section

**Hover states:**
- Buttons: `scale(1.02)` + shadow lift, 150ms `ease-out`
- Cards: `translateY(-4px)` + shadow deepen, 200ms `ease-out`
- Links: underline slide-in from left, 150ms `ease-out`

**`prefers-reduced-motion` fallback:** All animations reduce to instant `opacity` transitions (no transforms). Scroll-triggered reveals show immediately without motion. Hover scale effects replaced with color-only feedback.

### Visual Atmosphere

**Background treatment:** Warm off-white solid (`--color-bg: #FBF9F5`) as the primary canvas. Alternating sections use `--color-bg-alt: #F3EFE7` for rhythm. Hero section may have a subtle radial gradient wash (warm, barely perceptible) or fine grain noise texture at low opacity (3–5%) to add depth without distraction.

**Shadow style:** Soft, warm-tinted shadows. Not grey — slightly warm:
- `--shadow-sm`: `0 1px 3px 0 hsla(20, 20%, 16%, 0.06)`
- `--shadow-md`: `0 4px 12px -2px hsla(20, 20%, 16%, 0.08), 0 2px 4px -1px hsla(20, 20%, 16%, 0.04)`
- `--shadow-lg`: `0 12px 32px -4px hsla(20, 20%, 16%, 0.1), 0 4px 8px -2px hsla(20, 20%, 16%, 0.05)`
- `--shadow-xl`: `0 24px 48px -8px hsla(20, 20%, 16%, 0.12)`

**Border radius system:** Slightly rounded — warm and friendly but not bubbly:
- `--radius-sm`: 6px (tags, badges)
- `--radius-md`: 10px (buttons, input fields)
- `--radius-lg`: 16px (cards, surfaces)
- `--radius-xl`: 24px (phone mockup frames, modal)
- `--radius-full`: 9999px (avatar circles, pills)

**Decorative elements:**
- Subtle organic blobs or soft abstract shapes as section background accents (low opacity, warm tones) — applied sparingly
- Thin horizontal dividers between major sections using `--color-border`
- No heavy geometric patterns; keep the feel organic and warm

**Image / illustration style guide:**
- Phone mockups in clay/matte device frames (warm grey or terracotta-tinted), angled slightly for depth
- Illustration style (if used): simple, warm line art with muted fill colors — think Notion's illustration style but warmer
- Icons: Line-based, 2px stroke, rounded caps, matching `--color-text-secondary` or `--color-primary`
- Photography (if used): natural light, slightly warm grade, real couples in real kitchens — not stock-photo perfection

---

## 5. Page Architecture

### Section Order

1. Navigation Bar
2. Hero
3. Problem Section ("The Old Way vs. With MirEgal")
4. How It Works (3-step flow)
5. Why Couples Choose MirEgal (benefit tiles)
6. Social Proof (testimonials)
7. Final CTA
8. Footer

### Section Specifications

---

#### 5.1 Navigation Bar

**Purpose:** Brand identification, language toggle, primary CTA access at all times.

**Layout:**
- Mobile: Logo (left) + hamburger menu (right). Hamburger opens a slide-down drawer with: language toggle, CTA button.
- Tablet/Desktop: Logo (left) + language toggle (center-right) + CTA button (right). Single row, sticky on scroll.

**Content:**
- Logo/wordmark: "MirEgal" — set in Fraunces SemiBold, `--color-text-primary`
- Language toggle: "DE / EN" — text-style toggle, `--color-text-secondary`
- CTA button: "App herunterladen" (DE) / "Get the App" (EN) — primary button variant

**Components:**
- `NavBar` (sticky, height: 64px mobile / 72px desktop)
- `Logo` (wordmark only, no icon for launch)
- `LanguageToggle` (text toggle, `data-de` / `data-en` switch)
- `Button` (primary variant, small size)
- `MobileMenu` (hamburger drawer)

**Visuals:** Background starts transparent, transitions to `--color-surface` with `--shadow-sm` on scroll (> 50px).

**Mobile treatment:** Hamburger icon (right), 44×44px touch target. Drawer slides down from nav, contains language toggle and CTA.

**Animation:** Nav background fade-in on scroll (200ms). Mobile drawer: slideDown 250ms `ease-out`.

---

#### 5.2 Hero Section

**Purpose:** Immediate emotional hook. Visitor understands in < 5 seconds: "This is for couples who can't agree on dinner."

**Layout:**
- Mobile: Stacked — headline → subheadline → CTA buttons → phone mockup (below)
- Tablet: Same stack but wider, mockup starts to float right slightly
- Desktop: Two-column — text content (left, ~55%) + phone mockup (right, ~45%). Vertically centered.

**Content:**

*Headline (DE — default):*
> Weil Hunger der schlechteste Verhandlungspartner ist.

*Headline (EN):*
> Stop dinner from becoming a negotiation.

*Subheadline (DE):*
> Rezepte sammeln, gemeinsam entscheiden, eine Einkaufsliste. MirEgal macht Schluss mit dem täglichen „Was essen wir?"

*Subheadline (EN):*
> Save recipes, agree together, one grocery list. MirEgal ends the nightly "what are we eating?" loop.

*CTA buttons:*
- App Store badge (styled placeholder) — `id="cta-hero-appstore"` `data-cta="hero-appstore"`
- Google Play badge (styled placeholder) — `id="cta-hero-playstore"` `data-cta="hero-playstore"`

*Visual:*
- Phone mockup placeholder (angled, showing the recipe swipe/match screen)
- Clay/matte device frame in warm grey

**Components:**
- `HeroHeadline` — Fraunces Bold, hero display size
- `HeroSubheadline` — DM Sans Regular, body large size, `--color-text-secondary`
- `AppStoreBadge` × 2 — styled placeholder blocks (64px height, rounded, dark bg)
- `PhoneMockup` — placeholder with border-radius `--radius-xl`, warm soft shadow

**Visuals:** Hero section has `--color-bg` background. Optional: very subtle radial gradient wash from top-left (warm cream to transparent) to add depth. No heavy background.

**Mobile treatment:** Full stack, mockup below text. Headline at 40px, substantial but not cramped. CTA buttons side by side (if space) or stacked. Mockup centered, max-width 280px.

**Animation:** Page load stagger sequence (documented in Motion section above).

---

#### 5.3 Problem Section

**Purpose:** Name the pain. Make the visitor nod and think "yes, that's exactly us."

**Layout:**
- Mobile: Stacked — section title → "old way" block → "new way" block
- Desktop: Two-column comparison — "Der alte Weg" (left) vs. "Mit MirEgal" (right)

**Content:**

*Eyebrow (DE):* Das Problem / *Eyebrow (EN):* The Problem

*Section title (DE):*
> Zusammen kochen, getrennt planen.

*Section title (EN):*
> You cook together. You plan apart.

*"Der alte Weg" / "The old way" column:*
- 📱 Rezepte verstreut über Instagram, TikTok, Screenshots und Links
- 🤷 Jeden Abend: „Was essen wir?" — Keine Antwort
- 📝 Einkaufsliste? Doppelt geschrieben oder vergessen
- 😤 Ein Wiederholfehler, keine Lösung in Sicht

*"Mit MirEgal" / "With MirEgal" column:*
- ✅ Alle Rezepte an einem Ort — automatisch extrahiert
- 💚 Gemeinsam entscheiden — schnell, spielerisch, fair
- 🛒 Eine Liste, keine Duplikate, ein Tipp
- 😌 Weniger Drama. Mehr Abendessen.

**Components:**
- `SectionEyebrow` — Label style, uppercase, `--color-primary`
- `SectionTitle` — H2, Fraunces SemiBold
- `ComparisonColumn` × 2 — card-style with icon + text list
- Old-way column: background `--color-bg-alt`, slightly muted styling
- New-way column: background `--color-surface`, subtle primary border-left or glow

**Visuals:** Clean two-column layout. Old way column is visually de-emphasized (muted colors, dashed borders). New way column is elevated (brighter, subtle primary accent).

**Mobile treatment:** Stacks vertically. Old way first, then new way below. Full-width cards with `--space-4` padding.

**Animation:** Both columns fade in on scroll with 80ms stagger. New-way column may have a subtle border glow pulse on first reveal.

---

#### 5.4 How It Works (3-Step Flow)

**Purpose:** Show the core workflow is dead simple. Three steps, not thirty.

**Layout:**
- Mobile: Vertical stack — step 1 → step 2 → step 3, each as a card
- Desktop: Three-column grid, numbered, with connecting line/dots between steps

**Content:**

*Eyebrow (DE):* So funktioniert's / *Eyebrow (EN):* How It Works

*Section title (DE):*
> Gefunden. Geeinigt. Gekocht.

*Section title (EN):*
> Saved. Agreed. Cooked.

| Step | Title (DE) | Title (EN) | Description (DE) | Description (EN) | Icon concept |
|------|-----------|-----------|------------------|------------------|--------------|
| 1 | Speichern | Save | Importiere jedes Rezept von Instagram, TikTok oder einem Screenshot. Die KI extrahiert die Zutaten automatisch. | Import any recipe from Instagram, TikTok, or a screenshot. AI extracts the ingredients automatically. | Download/import arrow into phone |
| 2 | Einigen | Agree | Teile Rezepte mit deinem Partner. Swipt gemeinsam durch und matched auf eure Favoriten. | Share recipes with your partner. Swipe through together and match on your favorites. | Two overlapping hearts / cards |
| 3 | Einkaufen | Shop | Ein Tipp — eine Einkaufsliste für die ganze Woche. Keine Duplikate. Fertig. | One tap — one grocery list for the whole week. No duplicates. Done. | Shopping bag with checkmark |

**Components:**
- `StepCard` × 3 — with step number (large, `--color-primary`, Fraunces), title (H3), description (Body), icon placeholder
- `StepConnector` — horizontal dotted line connecting steps on desktop (hidden on mobile)

**Visuals:** Each step card on `--color-surface` background with `--shadow-sm`. Step number is large (3rem) and in `--color-primary`. Optional: subtle phone mockup inside each card showing the relevant screen.

**Mobile treatment:** Vertical stack, full-width cards. Step connector becomes vertical dotted line between cards. Numbers double as visual anchors.

**Animation:** Cards stagger in on scroll (0ms, 120ms, 240ms delay). Numbers may have a subtle scale-up (0.8 → 1) with the `ease-out` curve.

---

#### 5.5 Why Couples Choose MirEgal (Benefit Tiles)

**Purpose:** Reinforce differentiation. Answer "why this and not Paprika / a shared Notes doc?"

**Layout:**
- Mobile: Stacked full-width tiles (2 per row if space, else 1)
- Tablet: 2×2 grid
- Desktop: 4-column grid or 2×2 with generous spacing

**Content:**

*Eyebrow (DE):* Warum MirEgal? / *Eyebrow (EN):* Why MirEgal?

*Section title (DE):*
> Weniger App. Mehr Abendessen.

*Section title (EN):*
> Less app. More dinner.

| Tile | Title (DE) | Title (EN) | Description (DE) | Description (EN) | Icon concept |
|------|-----------|-----------|------------------|------------------|--------------|
| 1 | Für zwei gebaut | Built for two | Gemeinsamer Posteingang, Match-Flow, ein Ergebnis. Kein Solo-Tool für Power-User. | Shared inbox, match flow, one outcome. Not a solo tool for power users. | Two people / pair icon |
| 2 | Jedes Rezept, überall | Any recipe, anywhere | Instagram Reels, TikTok, Screenshots, Links — alles wird zum strukturierten Rezept. | Instagram Reels, TikTok, screenshots, links — everything becomes a structured recipe. | Globe / multi-source icon |
| 3 | Kein Setup, keine Komplexität | No setup, no complexity | Keine Diätprofile, kein Vorratsmanagement, kein Kalorien-Tracking. Ein klarer Loop. | No diet profiles, no pantry inventory, no calorie tracking. One clear loop. | Sparkle / simplicity icon |
| 4 | Eine Liste, keine Duplikate | One list, no duplicates | KI-generierte Einkaufsliste mit einem Tipp. Zusammengeführt, sortiert, fertig. | AI-generated grocery list in one tap. Merged, sorted, done. | List with checkmark |

**Components:**
- `BenefitTile` × 4 — icon (48×48px), title (H3, Fraunces), description (Body, `--color-text-secondary`), background `--color-surface`, `--shadow-sm`, `--radius-lg`

**Visuals:** Clean card grid. Icons are line-style in `--color-primary`. Cards have uniform padding `--space-6`. Hover: subtle lift + shadow deepen.

**Mobile treatment:** Stacked 1-column, full-width cards with `--space-4` gap between. Icons left-aligned with text.

**Animation:** Tiles stagger in on scroll (80ms between each). Hover: `translateY(-4px)` + `--shadow-md`, 200ms.

---

#### 5.6 Social Proof (Testimonials)

**Purpose:** Build trust. Show real couples who solved this exact problem.

**Layout:**
- Mobile: Single testimonial card, full-width. Swipeable if JS supports it, otherwise stacked.
- Desktop: Two testimonial cards side by side

**Content:**

*Eyebrow (DE):* Was Paare sagen / *Eyebrow (EN):* What Couples Say

*Testimonial 1 (DE — featured):*
> „Wir haben aufgehört, jede Woche 20 Minuten darüber zu reden, was wir essen wollen. Jetzt swipen wir kurz durch und fertig."
> — A. & T., München

*Testimonial 2 (EN — global version placeholder):*
> "We used to spend more time deciding what to eat than actually cooking. MirEgal turned a 20-minute negotiation into a 2-minute swipe."
> — J. & S., Berlin

**Components:**
- `TestimonialCard` × 2 — large quotation mark decorative element, quote text (Body large, italic, `--color-text-primary`), attribution (Caption, `--color-text-muted`), avatar placeholder (circle, 48px, `--color-bg-alt`)

**Visuals:** Cards on `--color-surface` with `--shadow-md`. Large decorative opening quote mark in `--color-primary` at 20% opacity. Clean, editorial feel.

**Mobile treatment:** Stacked vertically, one card per view. `--space-8` between cards.

**Animation:** Fade in on scroll. Quote mark may have subtle scale entrance.

---

#### 5.7 Final CTA Section

**Purpose:** Strong re-statement of the promise. Convert visitors who've scrolled the full page.

**Layout:**
- Mobile: Centered stack — headline → subtitle → app store buttons → optional email capture
- Desktop: Same centered layout, wider container, buttons side by side

**Content:**

*Headline (DE):*
> Abendessen ohne Drama.

*Headline (EN):*
> Dinner without drama.

*Subtitle (DE):*
> Rezepte sammeln. Gemeinsam entscheiden. Eine Liste. Fertig.

*Subtitle (EN):*
> Save recipes. Agree together. One list. Done.

*CTA buttons:*
- App Store badge — `id="cta-footer-appstore"` `data-cta="footer-appstore"`
- Google Play badge — `id="cta-footer-playstore"` `data-cta="footer-playstore"`

*Optional email capture:*
- Input field: placeholder "Deine E-Mail-Adresse" / "Your email address"
- Submit button: "Früher Zugang" / "Early access"
- `id="cta-early-access"` `data-cta="early-access"`

**Components:**
- `SectionTitle` — H2, Fraunces Bold, larger (H1 equivalent)
- `SectionSubtitle` — Body large, `--color-text-secondary`
- `AppStoreBadge` × 2
- `EmailCapture` — input + button inline, `--radius-md`, `--shadow-sm`

**Visuals:** Background `--color-bg-alt` to differentiate from preceding section. Generous padding (1.5× normal section padding). Centered text, max-width 600px for readability.

**Mobile treatment:** Fully centered stack. Email input and button stack vertically. Buttons at full width.

**Animation:** Headline and subtitle fade in on scroll. Buttons stagger in after (120ms delay).

---

#### 5.8 Footer

**Purpose:** Legal links, brand closure, minimal.

**Layout:**
- Mobile: Stacked — wordmark → links (stacked or wrapped) → copyright
- Desktop: Single row — wordmark (left) → links (center) → copyright (right)

**Content:**
- Wordmark: "MirEgal" — Fraunces SemiBold, smaller size
- Links: Impressum | Datenschutz / Privacy | Kontakt / Contact
- Copyright: © 2026 MirEgal

**Components:**
- `Footer` — background `--color-text-primary` (dark), text `--color-bg`
- `FooterLink` — Caption size, `--color-text-muted` on dark, hover: `--color-bg`

**Visuals:** Dark background (inverted), clean, minimal. No heavy decorations.

**Mobile treatment:** Centered stack, links wrapped with `--space-4` between them.

**Animation:** None — footer should be instant.

---

## 6. Component Library

### Button

| Variant | Background | Text | Border | Padding | Radius |
|---------|-----------|------|--------|---------|--------|
| Primary | `--color-primary` | `--color-text-on-primary` | none | 14px 28px | `--radius-md` |
| Primary (hover) | `--color-primary-hover` | `--color-text-on-primary` | none | 14px 28px | `--radius-md` |
| Secondary | transparent | `--color-primary` | 2px solid `--color-primary` | 12px 26px | `--radius-md` |
| Secondary (hover) | `--color-primary-light` | `--color-primary` | 2px solid `--color-primary` | 12px 26px | `--radius-md` |
| Ghost | transparent | `--color-text-secondary` | none | 12px 16px | `--radius-md` |
| Ghost (hover) | `--color-bg-alt` | `--color-text-primary` | none | 12px 16px | `--radius-md` |

- Font: DM Sans Medium, 1rem (16px)
- Min-height: 48px (mobile) / 44px (desktop)
- Min touch target: 44×44px on all variants
- States: default, hover, active (`scale(0.97)`, 80ms), disabled (`opacity: 0.5`, no pointer)
- Loading: button text replaced with spinner (16px), `--color-text-on-primary`

### App Store Badge

- Dimensions: auto width × 52px height (mobile) / 56px height (desktop)
- Style: Dark background (`--color-text-primary`), white text/icon placeholder
- Radius: `--radius-md`
- Pair spacing: `--space-3` between App Store and Google Play
- Touch target: full badge area, minimum 44×52px

### Card (generic)

- Background: `--color-surface`
- Padding: `--space-5` (mobile) / `--space-6` (desktop)
- Radius: `--radius-lg`
- Shadow: `--shadow-sm` (default), `--shadow-md` (hover)
- Border: 1px solid `--color-border` (optional, on specific variants)

### Phone Mockup

- Frame: rounded rect with `--radius-xl`, background `--color-text-primary` (dark shell)
- Screen area: inset by 8px, `--radius-lg` inner radius
- Screen content: placeholder gradient or solid `--color-bg-alt` with centered icon
- Shadow: `--shadow-xl` for depth
- Max-width: 280px (mobile), 320px (tablet), 360px (desktop)
- Alt text: descriptive of the screen shown

### Section Eyebrow

- Font: DM Sans Bold, Label size, uppercase
- Color: `--color-primary`
- Letter-spacing: 0.1em
- Margin-bottom: `--space-3`

### Testimonial Card

- Background: `--color-surface`
- Padding: `--space-6` (mobile) / `--space-8` (desktop)
- Radius: `--radius-lg`
- Shadow: `--shadow-md`
- Quote mark: decorative `"` in Fraunces, 4rem, `--color-primary` at 20% opacity, positioned top-left
- Quote text: DM Sans Regular Italic, Body large, `--color-text-primary`
- Attribution: DM Sans Medium, Caption, `--color-text-muted`

### Email Capture

- Input: height 48px, `--radius-md`, border 1px `--color-border`, background `--color-surface`, font DM Sans Regular 1rem
- Input focus: border `--color-primary`, shadow `0 0 0 3px hsla(12, 76%, 48%, 0.15)`
- Button: Primary variant, attached right (desktop) or full-width below (mobile)
- Layout: inline on desktop (`display: flex`), stacked on mobile

### Language Toggle

- Style: text-only, "DE / EN" with pipe separator
- Active language: `--color-text-primary`, font-weight 700
- Inactive language: `--color-text-muted`, font-weight 400
- Touch target: 44×44px minimum per language option
- Separator: `--color-border`, font-weight 400

---

## 7. Mobile-First Specifications

**Breakpoints:**
- Mobile: < 768px
- Tablet: 768px – 1023px
- Desktop: ≥ 1024px
- Wide: ≥ 1400px

**Navigation:**
- Mobile: Hamburger drawer — icon top-right (44×44px), drawer slides down from nav bar (250ms `ease-out`). Overlay: `--color-text-primary` at 50% opacity behind drawer.
- Tablet+: Horizontal bar, all elements visible. Sticky on scroll.

**Touch targets:**
- All interactive elements: minimum 44×44px
- Exceptions: none — all buttons, links, toggles meet this minimum.

**Touch target spacing:**
- Minimum 8px between adjacent interactive elements.

**Font size floor:**
- 16px body on mobile — never below this for any interactive or body text.
- Caption (14px) only for non-interactive supplementary text.

**Thumb reach zones:**
- Primary CTAs (App Store badges) placed in the natural scroll flow, never above the fold requiring a reach to the top of the screen.
- Final CTA section ensures download buttons are in the bottom 60% of the viewport on mobile.
- Mobile hamburger menu CTA button positioned within thumb reach in the drawer.

**Responsive section behavior:**

| Section | Mobile | Tablet | Desktop |
|---------|--------|--------|---------|
| Nav | Hamburger + logo | Full nav bar | Full nav bar |
| Hero | Stacked: text → buttons → mockup | Stacked with wider text | 2-column: text left, mockup right |
| Problem | Stacked: old way → new way | 2-column comparison | 2-column comparison |
| How It Works | Stacked cards, vertical connector | 3-column grid | 3-column grid with horizontal connector |
| Benefits | 1-column stack | 2×2 grid | 4-column or 2×2 |
| Testimonials | Stacked cards | 2-column | 2-column |
| CTA | Centered stack, buttons stacked | Centered, buttons inline | Centered, buttons inline |
| Footer | Centered stack | Single row | Single row |

**Performance:**
- Lazy load all images below the fold (`loading="lazy"`)
- No external font requests in initial implementation (use system font stack fallback; Google Fonts loaded via preconnect + swap if used)
- No heavy JS animations — CSS-only with `prefers-reduced-motion` check
- Above-the-fold critical CSS inlined in `<style>` in `<head>`
- Target: < 200KB total page weight (no images)

**Haptic feedback:**
- Not applicable for web — this spec is for a responsive web page, not a native app

---

## 7a. Micro-Interaction Specifications

### Interactive Component Table

| Component | Trigger | Duration | Easing | Effect | Reduced-motion fallback |
|-----------|---------|----------|--------|--------|------------------------|
| Primary Button | hover | 150ms | ease-out | `scale(1.02)` + `--shadow-md` | background color darken only |
| Primary Button | active/click | 80ms | ease-in | `scale(0.97)` | instant color change |
| Secondary Button | hover | 150ms | ease-out | `background: --color-primary-light` | background color only |
| Card (Benefit Tile) | hover | 200ms | ease-out | `translateY(-4px)` + `--shadow-md` | border-color `--color-primary` |
| Testimonial Card | hover | 200ms | ease-out | `--shadow-lg` (deepened shadow) | border-color change |
| Nav link | hover | 150ms | ease-out | underline slide-in from left | text color `--color-primary` |
| Language Toggle | click | 0ms | instant | active state swap | same |
| Email input | focus | 200ms | ease-out | border `--color-primary` + focus ring | border-color only |
| App Store Badge | hover | 150ms | ease-out | `scale(1.03)` + subtle brightness lift | opacity change |
| Hamburger icon | click | 250ms | ease-out | morphs to X (rotate lines) | instant swap |
| Mobile drawer | open | 250ms | ease-out | `slideDown` from nav | instant appear |
| Mobile drawer | close | 200ms | ease-in | `slideUp` | instant disappear |
| Nav background | scroll > 50px | 200ms | ease-out | `transparent → --color-surface` + `--shadow-sm` | instant background |

### Page Load Sequence

| Element | Effect | Delay | Duration | Easing |
|---------|--------|-------|----------|--------|
| Hero headline | `fadeInUp` (`translateY(20px → 0)` + `opacity: 0 → 1`) | 0ms | 600ms | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Hero subtitle | `fadeInUp` | 120ms | 500ms | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Hero CTA buttons | `fadeInUp` | 240ms | 400ms | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Hero phone mockup | `fadeIn` + `scale(0.96 → 1)` | 100ms | 800ms | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Nav bar | `fadeIn` | 0ms | 300ms | `ease-out` |

### Scroll-Triggered Reveals

| Section | Trigger offset | Effect | Duration | Easing | Stagger |
|---------|---------------|--------|----------|--------|---------|
| Problem columns | 80px from bottom | `fadeInUp` `translateY(24px → 0)` | 400ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 80ms between columns |
| How It Works steps | 80px from bottom | `fadeInUp` | 400ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 120ms between steps |
| Benefit tiles | 80px from bottom | `fadeInUp` | 400ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 80ms between tiles |
| Testimonial cards | 80px from bottom | `fadeIn` | 500ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 100ms between cards |
| CTA section | 80px from bottom | `fadeInUp` | 400ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 80ms title → subtitle → buttons |

---

## 8. Copy Guidelines

**Tone of voice:** Confident, warm, slightly dry/witty. Like a friend who's good with words — not a motivational coach and not a corporate brief. Think: Mailchimp's humor meets Notion's clarity.

**Tone adjectives:** direct, light, warm, clever, unpretentious

**Headline formula:** Provocative observation or witty truth → short enough to read in one breath. Framing the *problem* is more powerful than describing the *feature*.

**CTA verb patterns:**
- Primary: "herunterladen" / "Get" (direct, low friction)
- Secondary: "Jetzt starten" / "Start now", "Früher Zugang" / "Early access"
- Avoid: "Discover", "Learn more", "Explore" (too passive)

**Social proof format:**
- Quote in quotation marks, italic
- Attribution: First initial & first initial, city (e.g., "A. & T., München")
- No full names, no photos for launch (placeholder avatars)

**Microcopy rules:**
- Button labels: 2–4 words max, action-oriented
- Input placeholders: describe what to type, not what the field is ("deine@email.de", not "E-Mail-Adresse eingeben")
- Error messages (for email capture): "Bitte gib eine gültige E-Mail-Adresse ein." / "Please enter a valid email address."
- Success message: "Du bist dabei! Wir melden uns." / "You're in! We'll be in touch."

**Language toggle behavior:**
- All user-visible text has `data-de` and `data-en` attributes
- Toggle swaps `textContent` based on active language
- Default language: German (DACH launch first)
- Toggle state stored in `localStorage` for return visits

---

## 9. Asset Requirements

**Logo:**
- Wordmark "MirEgal" in Fraunces SemiBold
- Formats needed: SVG (primary), PNG fallback (2x for retina)
- Color variants: `--color-text-primary` on light bg, `--color-bg` on dark bg (footer)

**Hero visual:**
- Phone mockup showing the recipe swipe/match screen
- Style: clay/matte device frame, warm grey tint, angled 5–10° for depth
- Placeholder: `<div>` styled as phone frame with inner gradient and centered app icon
- Dimensions: 360×720px (2x for retina)

**App Store badges:**
- Apple App Store badge: standard black badge, localized (DE/EN)
- Google Play badge: standard badge, localized
- Placeholder: styled `<a>` elements with dark bg, white text, store icon + text
- Dimensions: ~135×40px (Apple), ~135×40px (Google)

**Testimonial avatars:**
- Placeholder: circle with initials, background `--color-bg-alt`, text `--color-text-secondary`
- Size: 48×48px

**Icons:**
- Style: 24×24px, 2px stroke, rounded line-caps, consistent with Lucide or Phosphor icon style
- Colors: `--color-text-secondary` (default), `--color-primary` (in benefit tiles)
- Icons needed:
  - Download/import arrow (Save step)
  - Two hearts / overlapping cards (Agree step)
  - Shopping bag with checkmark (Shop step)
  - Two people / pair (Built for two)
  - Globe / multi-source (Any recipe)
  - Sparkle / wand (No complexity)
  - List with checkmark (One list)
  - Hamburger menu (mobile nav)
  - X / close (mobile nav close)

**OG image:**
- Dimensions: 1200×630px
- Content: "MirEgal" wordmark + tagline + phone mockup on warm background
- Format: PNG or JPG, optimized < 300KB

---

## 10. Developer Handoff Checklist

- [ ] **Fonts:** `@fontsource/fraunces` and `@fontsource/dm-sans` (npm) OR Google Fonts preconnect: `https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=DM+Sans:wght@400;500;700&display=swap`
- [ ] **Colors:** All colors documented in HSL format with semantic token names ready for `tokens.css` (see Color System table in Section 4)
- [ ] **Breakpoints:** Mobile `< 768px`, Tablet `768–1023px`, Desktop `≥ 1024px`, Wide `≥ 1400px`
- [ ] **Animations:** All timings, easings, and `prefers-reduced-motion` fallbacks specified in Section 7a
- [ ] **Images:** All placeholder assets listed with dimensions in Section 9 (prevents CLS)
- [ ] **Accessibility:**
  - Contrast ratios: `--color-primary` (#D74A1F) on white = 4.6:1 (passes AA for body); on `--color-bg` (#FBF9F5) = 4.5:1 (passes AA)
  - `--color-text-primary` (#332722) on `--color-bg` (#FBF9F5) = 13.8:1 (passes AAA)
  - All interactive elements have aria labels
  - Semantic HTML: `<main>`, `<section>`, `<nav>`, `<footer>`, proper `h1` → `h2` → `h3` hierarchy
  - Language toggle updates `<html lang="">` attribute
- [ ] **Performance budget:** Target Lighthouse ≥ 95 performance, 100 SEO. < 200KB total (excluding images). No render-blocking scripts.
- [ ] **Tech stack (initial):** Single self-contained HTML file with inline CSS and minimal vanilla JS. No framework dependencies.
- [ ] **Tech stack (future migration):** Astro (SSG) + React islands + Tailwind CSS + TypeScript + shadcn/ui
- [ ] **shadcn/ui components (for future migration):**
  - `Button` (primary, secondary, ghost variants) — all sections
  - `Card` — benefit tiles, testimonials, step cards
  - `Input` — email capture
  - `NavigationMenu` — desktop nav
  - `Sheet` — mobile nav drawer
  - `Badge` — eyebrow labels (optional)
- [ ] **Interactive components requiring `client:` directives (for Astro migration):**
  - `LanguageToggle` — `client:load` (needs to run immediately)
  - `MobileMenu` — `client:load` (interactive nav)
  - `EmailCapture` — `client:visible` (below fold)
  - `ScrollReveal` — `client:visible` (IntersectionObserver wrapper)
- [ ] **OG image:** 1200×630px, specified in Section 9
- [ ] **CTA tracking:** All primary buttons have `id` and `data-cta` attributes — specified per section
- [ ] **Language toggle:** `data-de` / `data-en` attributes on all text elements, JS toggle script, `localStorage` persistence, `<html lang="">` update
- [ ] **Dark mode ready:** All values use CSS custom properties (`--color-*`). Dark theme tokens documented for future `[data-theme="dark"]` block.
