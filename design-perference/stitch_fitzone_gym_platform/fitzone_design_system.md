---
name: "FitZone Athletic Club Design System"
description: "High-contrast dark athletic design system with neon lime accents, bold geometric display typography, and charcoal tonal surfaces for the FitZone gym membership platform."
---

## Overview

FitZone is a modern, high-energy athletic club and gym membership platform built for individuals who take strength, conditioning, and measurable progress seriously. The interface conveys raw power, precision, and momentum through deep charcoal surfaces, crisp structural borders, and electric neon lime accents (`#B6FF3B`).

The visual direction blends **High-Contrast / Bold** athletic typography with **Corporate / Modern** clarity for membership management, billing, and administration. Every screen avoids generic SaaS clutter in favor of dramatic photography, scannable metrics, and decisive calls to action.

## Colors

The palette is anchored in deep obsidian and charcoal neutrals paired with FitZone's signature **Neon Lime** (`#B6FF3B`) accent. Dark mode is the primary and sole theme polarity, using tonal charcoal layers (`surface` through `surface-container-highest`) to establish depth without harsh pure-black halation.

- **Neon Lime (`#B6FF3B`):** Reserved for primary CTAs, active membership highlights, key metrics, and focal accents. Paired exclusively with deep forest-black (`#121F00`) text for maximum contrast.
- **Charcoal Surfaces:** Four-step neutral elevation (`#0E0E11` → `#16161A` → `#1E1E24` → `#282830`) separates page canvas, cards, elevated modals, and interactive hover states.
- **Semantic Status:** Green, amber, and coral-red tokens communicate active memberships, expiring plans, and failed payments—never used decoratively.

```yaml
colors:
  neon-lime: "#B6FF3B"
  on-neon-lime: "#121F00"
  primary: "#B6FF3B"
  on-primary: "#121F00"
  primary-container: "#223600"
  on-primary-container: "#D4FF92"
  secondary: "#C7F086"
  on-secondary: "#121F00"
  surface: "#0E0E11"
  surface-container-low: "#16161A"
  surface-container: "#1E1E24"
  surface-container-high: "#282830"
  surface-container-highest: "#303034"
  on-surface: "#F3EFF5"
  on-surface-variant: "#ACAAB0"
  outline: "#78767B"
  outline-variant: "#303034"
  success: "#95DA03"
  on-success: "#121F00"
  success-container: "#223600"
  on-success-container: "#D4FF92"
  warning: "#F59E0B"
  on-warning: "#1F1300"
  warning-container: "#3D2800"
  on-warning-container: "#FDE68A"
  error: "#FF897D"
  on-error: "#410002"
  error-container: "#690005"
  on-error-container: "#FFDAD6"
```

## Typography

FitZone pairs **Red Hat Display** for impactful, athletic headlines with **Commissioner** for clean, highly legible body copy and UI controls, and **Source Code Pro** for transaction IDs, membership codes, and tabular figures.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Display"
    fontSize: 56px
    fontWeight: 800
    lineHeight: 62px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Red Hat Display"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Red Hat Display"
    fontSize: 40px
    fontWeight: 800
    lineHeight: 46px
    letterSpacing: -0.8px
  display-md-mobile:
    fontFamily: "Red Hat Display"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Red Hat Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Red Hat Display"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Red Hat Display"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Commissioner"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-md:
    fontFamily: "Commissioner"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Commissioner"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.6px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Marketing pages (Homepage, Membership) use a **12-column Fluid Grid** constrained to a `1280px` max-width container with generous vertical section rhythm (`64px`–`96px`). Auth pages use a **50/50 split layout** on desktop that collapses to a single-column focused form on mobile. User and Admin Dashboards use a **persistent 260px left sidebar** on desktop (`lg:`) that collapses into a slide-over mobile drawer below `1024px`.

All spacing follows a strict `4px` / `8px` base grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 24px
```

## Elevation & Depth

FitZone relies on **Tonal Layering** and **Subtle Hairline Borders** (`outline-variant`) rather than heavy drop shadows. Cards sit on `surface-container-low` or `surface-container` with `1px` borders, stepping up to `surface-container-high` on hover. Featured elements—such as the hero CTA and the "MOST POPULAR" 6-month membership card—use a crisp `neon-lime` border and subtle ambient lime glow to draw immediate focus without visual noise.

## Shapes

The shape language balances athletic precision with modern approachability: crisp `8px` corners on inputs and buttons, `12px`–`16px` on cards and dashboard widgets, and `9999px` pill badges for status indicators and popular tags.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, athletic, and immediate. Hover states and button presses snap within `120ms`, card elevations settle in `200ms`, and mobile drawers slide smoothly in `250ms`. Only `transform`, `opacity`, and color properties are animated, and `prefers-reduced-motion` is respected.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, motivating, and grounded—focused on measurable strength and real training rather than empty fitness clichés.
- **Capitalisation:** Display hero headlines use bold uppercase (`BUILD YOUR STRONGER SELF`, `CHOOSE YOUR FITNESS JOURNEY`); UI headings, buttons, and navigation use Title Case or Sentence Case consistently.
- **Action labels:** Specific, outcome-driven verbs (`Join FitZone`, `Buy Membership`, `Renew Membership`, `Create Account`).
- **Numbers & Currency:** All membership pricing uses Indian Rupee formatting (`₹999`, `₹4,999`, `₹8,999`) with `tabular-nums` alignment across pricing cards, tables, and revenue metrics.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
