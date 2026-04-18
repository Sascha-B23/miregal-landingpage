# Landing Page Agent Prompt

Use this prompt as the complete brief when instructing an agent or AI tool to generate a landing page for MirEgal.

---

## AGENT PROMPT

You are a senior frontend developer and conversion copywriter. Your task is to build a **high-performance, mobile-first landing page** for a consumer app called **MirEgal**.

Build the page as a single self-contained HTML file with embedded CSS and minimal vanilla JavaScript. No framework dependencies. Optimised for fast load, accessibility, and conversion.

---

### Product

**App name (DACH market):** MirEgal – Rezept-Planer für Paare
**App name (global/English):** Dunno – Couples Meal Sync

**Category:** Consumer utility app — recipe capture and couple meal coordination.

**Core promise:**
> Stop dinner from becoming a negotiation.
> (German: Weil Hunger der schlechteste Verhandlungspartner ist.)

**One-sentence description:**
MirEgal turns scattered recipe inspiration into a shared plan and one grocery list — without the nightly negotiation.

---

### The problem (use this to frame the hero section)

Couples cook together but plan separately. Recipe ideas pile up across Instagram Reels, TikTok saves, shared links, and screenshots. Nothing is organised. Agreeing on what to cook requires effort every single week. Building the grocery list is manual work done twice.

This is a recurring coordination problem, not a recipe-finding problem.

---

### The solution

MirEgal is a shared workflow in three steps:

1. **Save** — import any recipe from Instagram, TikTok, or a screenshot. AI extracts the structured recipe card automatically.
2. **Agree** — share the recipe with your partner and match on meals through a quick swipe or like flow.
3. **Shop** — one tap generates a single deduplicated grocery list for the week.

---

### Target audience

**Primary:** couples who cook together (ages roughly 25–40, urban, mobile-native, uses social media for recipe inspiration).

**Pain they recognise:** the nightly "what are we eating?" loop. Endless scrolling with no decision. Planning groceries twice. Dinner as a low-stakes but recurring friction point.

---

### Differentiators (what makes this different from Paprika, AnyList, Choosy, etc.)

- **Coordination-first, not catalogue-first.** The app is not a recipe database you browse. It starts from your own saved inspiration.
- **Built for two.** The agreement flow is designed for a partner, not a solo power-user.
- **Simpler.** No calorie tracking, no pantry inventory, no nutrition dashboards. One clear loop: save → agree → shop.
- **Social-media native.** Instagram Reels, TikTok, and screenshots are first-class inputs, not afterthoughts.

Do NOT position this as an all-in-one kitchen operating system. Keep framing tight and fast.

---

### Messaging and tone

**Primary headline options (pick the strongest for the hero):**
- "Stop dinner from becoming a negotiation." (English)
- "Weil Hunger der schlechteste Verhandlungspartner ist." (German)
- "Abendessen ohne Drama."
- "Gefunden. Geeinigt. Gekocht."
- "Vom Reel direkt auf den Tisch."
- "Zwei Menschen. Eine Entscheidung."

**Tone of voice:**
- Light, direct, and a little dry/witty
- Not motivational or wellness-coach
- Not feature-heavy or enterprise-y
- Feels like a product two smart people would actually enjoy using

**Phrases to use:**
- shared, agreed, together, one list, fast, no fuss
- "Save, agree, shop."
- couple, partner

**Phrases to avoid:**
- calorie, nutrition, diet, healthy eating, macro, budget planner
- household management, digital cookbook, kitchen assistant
- AI-powered (too generic — show it instead)

---

### Brand / Visual direction

**Feel:** clean, warm, modern. Feels like a premium consumer app rather than a productivity tool.

**Colour palette suggestion:** warm off-whites and creams as the base, one strong accent (e.g. deep terracotta, warm olive, or a rich navy). Avoid sterile flat-design blues typical of SaaS tools.

**Typography:** one serif or friendly display font for headlines; a clean sans-serif for body. Generous line heights. Readable on mobile first.

**Imagery / illustration approach:** if using placeholders, represent two people cooking, phone screenshots of a recipe being swipe-matched, or a simple grocery list on a phone screen. Avoid stock-photo kitchens with perfect lighting.

---

### Page structure

Build the page with these sections in this order:

1. **Nav bar** — Logo/wordmark "MirEgal", a language toggle (DE / EN placeholder), and one CTA button ("App herunterladen" / "Get the App").

2. **Hero section**
   - Primary headline (pick from the options above)
   - One-sentence subheadline clarifying the value prop
   - Two CTA buttons: App Store and Google Play (use placeholder badge images or styled buttons)
   - One visual: phone mockup or illustrated screenshot (use a styled placeholder)

3. **Problem section**
   - Describe the daily friction in plain language
   - Use a short list or two-column layout: "The old way" vs "With MirEgal"

4. **How it works** (3-step flow)
   - Step 1: Save — import from Instagram, TikTok, or a screenshot
   - Step 2: Agree — swipe through recipes together, match on your favourites
   - Step 3: Shop — one list, ready to go
   - Use icons or numbered steps with short text

5. **Why couples choose MirEgal** (feature/benefit section)
   - 3–4 benefit tiles:
     - "Built for two" — shared inbox, match flow, one outcome
     - "Any recipe, anywhere" — Instagram, TikTok, screenshots, links
     - "No setup, no complexity" — no diet profiles, no pantry inventory
     - "One list, no duplicates" — AI-generated grocery list in one tap

6. **Social proof placeholder**
   - Placeholder testimonial from a couple: "Wir haben aufgehört, jede Woche 20 Minuten darüber zu reden, was wir essen wollen." — A. & T., München
   - A second quote in English for the global version placeholder

7. **CTA section**
   - Strong re-statement of the core promise
   - Two download buttons (App Store + Google Play)
   - Optional: email capture field with label "Früher Zugang" / "Early access"

8. **Footer**
   - Wordmark
   - Links: Impressum / Privacy / Contact
   - Copyright line

---

### Technical requirements

- **Single HTML file** — inline CSS, minimal vanilla JS only where needed
- **Mobile-first** — tested at 375px, 768px, and 1280px breakpoints
- **Performance** — no external font requests unless using system font stack; no render-blocking scripts; optimised above-the-fold
- **Accessibility** — semantic HTML (`<main>`, `<section>`, `<nav>`), proper heading hierarchy (`h1` → `h2` → `h3`), alt text on all images
- **CTA tracking hooks** — add `id` and `data-cta` attributes to all primary buttons so analytics can be attached later
- **No framework dependencies** — React, Vue, Tailwind, Bootstrap, etc. are not allowed
- **Dark mode ready** — use CSS custom properties (`--color-*`) so a dark variant can be toggled later
- **Language toggle** — implement a simple JS toggle that swaps the page text between a German and English variant using `data-de` / `data-en` attributes on elements. Default to German (DACH launch first).

---

### Competitive context (inform but do not include in copy)

Main competitors in the space: Choosy (strongest DACH overlap), ReciMe, Deglaze, AnyList, Paprika Recipe Manager, Kitchen Stories.

| Competitor | URL |
| --- | --- |
| Choosy | https://www.choosy.de/ |
| ReciMe | https://www.recime.app/ |
| Deglaze | https://www.deglaze.app/ |
| My ReciNote | https://myrecinote.com/ |
| Allspice | https://www.allspiceapp.us/ |
| Recipe Keeper | https://recipekeeperonline.com/ |
| Recipe Notes | https://recipenotes.app/ |
| Umami | https://www.umami.recipes/ |
| Flavorish | https://www.flavorish.ai/ |
| Paprika Recipe Manager | https://www.paprikaapp.com/ |
| AnyList | https://www.anylist.com/ |
| Kitchen Stories | https://pages.kitchenstories.com/de/app |

- Choosy owns: AI weekly plans, broad household planning, nutrition filters, large recipe catalogue.
- MirEgal owns: couple coordination, external inspiration import, fast agreement flow, deliberate simplicity.
- Do not mention competitors by name anywhere on the page.

### Design reference / visual inspiration

The following sites represent the visual quality bar and feel to aim for:

- **https://www.choosy.de/** — clean consumer app landing page; good structure and warm, approachable tone.
- **https://heysame.de/Home** — strong visual execution; study the layout, spacing, typography, and overall polish.

Take clear cues from both sites in terms of section pacing, white space use, and how they present a mobile app to a consumer audience. The MirEgal page should feel at least as polished as these two references.

---

### Deliverable

Produce a single complete `index.html` file ready to open in a browser. Include:
- All HTML structure
- All CSS (inside a `<style>` tag in `<head>`)
- Language toggle script (inside a `<script>` tag before `</body>`)
- Placeholder `<img>` tags with descriptive `alt` attributes and visible placeholder styling for phone mockups and app store badges
- Comments in the HTML marking each section by name for easy future editing

The page must look polished, feel fast, and make a first-time visitor immediately understand what MirEgal does and why they should download it.
