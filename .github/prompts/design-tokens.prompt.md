---
name: "Design Tokens"
description: "Generate a tokens.css file from a PRD. Use when you have a landing page PRD and need a CSS custom properties file with all design tokens (colors, typography, spacing, shadows, radii, motion) ready for developer use."
argument-hint: "Path to the PRD file, e.g. PRD.md"
agent: agent
tools: [read, edit, search]
---

Read the PRD file provided as the argument (default: `./PRD.md` if no argument given). If the file path seems ambiguous, search the workspace for a `PRD.md`.

Extract every design decision from the PRD and generate a complete `tokens.css` file saved next to the PRD. The file must use CSS custom properties (variables) only — no Sass, no JS, no preprocessors.

## Extraction Rules

Parse the following PRD sections and map them to tokens:

| PRD Section | Token Category |
|---|---|
| Color System | `--color-*` |
| Typography — type scale | `--font-size-*`, `--font-weight-*`, `--line-height-*`, `--letter-spacing-*` |
| Typography — font families | `--font-family-display`, `--font-family-body`, `--font-family-mono` |
| Spacing & Grid | `--space-*`, `--container-max-width`, `--grid-columns-*` |
| Motion & Animation | `--duration-*`, `--easing-*` |
| Visual Atmosphere — shadows | `--shadow-*` |
| Visual Atmosphere — radii | `--radius-*` |
| Visual Atmosphere — z-index | `--z-*` |
| Breakpoints | `--breakpoint-*` |

If a PRD section is missing or vague, infer sensible defaults and add a `/* inferred */` comment on that line.

## Output Format

Structure the file exactly like this — sections in this order, every token on its own line with an inline comment explaining its intended use:

```css
/* ==========================================================================
   Design Tokens — [App Name] Landing Page
   Generated from PRD — [date]
   DO NOT EDIT MANUALLY — update the PRD and re-run /design-tokens
   ========================================================================== */

:root {

  /* --- Colors --- */
  --color-primary:        #000000; /* Main brand color, CTAs */
  --color-primary-hover:  #000000; /* CTA hover state */
  --color-secondary:      #000000; /* Secondary actions, links */
  --color-accent:         #000000; /* Highlights, badges, tags */
  --color-bg:             #ffffff; /* Page background */
  --color-surface:        #f5f5f5; /* Cards, modals, inputs */
  --color-border:         #e0e0e0; /* Dividers, input borders */
  --color-text-primary:   #111111; /* Body copy, headings */
  --color-text-secondary: #555555; /* Subheadings, labels */
  --color-text-muted:     #999999; /* Captions, placeholders */
  --color-success:        #000000;
  --color-error:          #000000;
  --color-warning:        #000000;

  /* --- Typography: Font Families --- */
  --font-family-display: 'Font Name', serif;   /* Hero headings, display text */
  --font-family-body:    'Font Name', sans-serif; /* Body, UI labels */
  --font-family-mono:    'Font Name', monospace;  /* Code snippets */

  /* --- Typography: Size Scale --- */
  --font-size-xs:   0.75rem;   /* 12px — captions, legal */
  --font-size-sm:   0.875rem;  /* 14px — labels, meta */
  --font-size-base: 1rem;      /* 16px — body text */
  --font-size-md:   1.125rem;  /* 18px — lead text */
  --font-size-lg:   1.25rem;   /* 20px — subheadings */
  --font-size-xl:   1.5rem;    /* 24px — H3 */
  --font-size-2xl:  2rem;      /* 32px — H2 */
  --font-size-3xl:  2.5rem;    /* 40px — H1 tablet */
  --font-size-4xl:  3rem;      /* 48px — H1 desktop */
  --font-size-5xl:  4rem;      /* 64px — Hero display */

  /* --- Typography: Weight --- */
  --font-weight-regular:   400;
  --font-weight-medium:    500;
  --font-weight-semibold:  600;
  --font-weight-bold:      700;
  --font-weight-black:     900; /* Display headings */

  /* --- Typography: Line Height --- */
  --line-height-tight:  1.1;  /* Display headings */
  --line-height-snug:   1.3;  /* Subheadings */
  --line-height-normal: 1.5;  /* Body text */
  --line-height-relaxed:1.75; /* Long-form prose */

  /* --- Typography: Letter Spacing --- */
  --letter-spacing-tight:  -0.02em; /* Large headings */
  --letter-spacing-normal:  0em;
  --letter-spacing-wide:    0.05em; /* Labels, caps */
  --letter-spacing-wider:   0.1em;  /* Eyebrow text */

  /* --- Spacing Scale (8px base unit) --- */
  --space-1:  0.25rem;  /*  4px */
  --space-2:  0.5rem;   /*  8px */
  --space-3:  0.75rem;  /* 12px */
  --space-4:  1rem;     /* 16px */
  --space-5:  1.25rem;  /* 20px */
  --space-6:  1.5rem;   /* 24px */
  --space-8:  2rem;     /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */
  --space-32: 8rem;     /* 128px */

  /* --- Section Padding --- */
  --section-padding-desktop: var(--space-24) var(--space-8);
  --section-padding-tablet:  var(--space-16) var(--space-6);
  --section-padding-mobile:  var(--space-12) var(--space-4);

  /* --- Grid & Layout --- */
  --container-max-width:    1200px;
  --grid-columns-desktop:   12;
  --grid-columns-tablet:    8;
  --grid-columns-mobile:    4;
  --grid-gutter-desktop:    var(--space-6);
  --grid-gutter-tablet:     var(--space-4);
  --grid-gutter-mobile:     var(--space-4);

  /* --- Border Radius --- */
  --radius-sm:   4px;
  --radius-md:   8px;
  --radius-lg:   12px;
  --radius-xl:   16px;
  --radius-2xl:  24px;
  --radius-full: 9999px; /* Pills, tags */

  /* --- Shadows --- */
  --shadow-sm:  0 1px 2px 0 rgba(0,0,0,0.05);
  --shadow-md:  0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06);
  --shadow-lg:  0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05);
  --shadow-xl:  0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04);
  --shadow-2xl: 0 25px 50px -12px rgba(0,0,0,0.25);

  /* --- Motion: Duration --- */
  --duration-instant: 80ms;
  --duration-fast:    150ms;
  --duration-normal:  250ms;
  --duration-slow:    400ms;
  --duration-slower:  600ms;
  --duration-page:    800ms;  /* Page load / hero entrance */

  /* --- Motion: Easing --- */
  --easing-default:    cubic-bezier(0.4, 0, 0.2, 1);  /* Standard */
  --easing-in:         cubic-bezier(0.4, 0, 1, 1);    /* Elements leaving */
  --easing-out:        cubic-bezier(0, 0, 0.2, 1);    /* Elements entering */
  --easing-bounce:     cubic-bezier(0.34, 1.56, 0.64, 1); /* Playful */
  --easing-spring:     cubic-bezier(0.175, 0.885, 0.32, 1.275);

  /* --- Z-Index Scale --- */
  --z-below:    -1;
  --z-base:      0;
  --z-raised:   10;
  --z-dropdown: 100;
  --z-sticky:   200;
  --z-overlay:  300;
  --z-modal:    400;
  --z-toast:    500;

  /* --- Breakpoints (for reference — use in @media queries) --- */
  --breakpoint-mobile:  768px;
  --breakpoint-tablet:  1199px;
  --breakpoint-desktop: 1200px;

}
```

## Rules

1. Replace every placeholder value with the exact value extracted from the PRD (hex codes, font names, sizes, timing values). Do not leave `#000000` or `'Font Name'` as-is.
2. If the PRD specifies a dark theme, add a `[data-theme="dark"] { }` block after `:root` with overridden color tokens only.
3. If the PRD specifies brand-colored shadows (e.g., "colored glow on cards"), add those as additional named shadow tokens (e.g., `--shadow-brand-glow`).
4. Keep every token that can't be extracted from the PRD but mark it `/* inferred — confirm with designer */`.
5. Save the file as `tokens.css` in the same directory as the PRD.
6. After saving, print a brief summary to chat:
   - How many tokens were extracted directly from the PRD vs. inferred
   - Which PRD sections were missing or vague (so the user can improve the PRD)
   - One-line reminder: "Import this file first in your stylesheet: `@import './tokens.css';`"
