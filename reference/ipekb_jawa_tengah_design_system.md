---
name: "IPeKB Jawa Tengah — Civic Editorial System"
description: "Clean, authoritative light-mode civic organization portal for DPD IPeKB Indonesia Provinsi Jawa Tengah, anchored in deep navy blue and warm golden yellow."
---

## Overview

The **IPeKB Jawa Tengah** design system supports the official web portal of DPD IPeKB Indonesia Provinsi Jawa Tengah (*Inspirasi Lintas Generasi*). Built for family planning counselors (Penyuluh KB), stakeholders, and the wider public, the interface balances institutional trust with approachable community warmth.

The visual language is **Corporate / Modern** with **Minimalist** editorial restraint: a crisp pure-white canvas, deep navy navigation and section headers, golden-yellow calls to action, and generous whitespace around photography and articles.

## Colors

The palette pairs a deep **Brand Navy** (`#0F3A68`) with a warm **Brand Gold** (`#F5D042`) accent on a pure white surface. Semantic roles are derived for WCAG AA contrast across light and dark modes, with light mode serving as the primary portal experience.

- **Brand Navy (`#0F3A68`):** Used for the top active navigation bar, section titles, social media badges, and primary interactive emphasis.
- **Brand Gold (`#F5D042`):** Used for primary action buttons (`Baca Artikel`, `Kirim Pesan`), hero headline emphasis, and active carousel indicators.

```yaml
colors:
  brand-navy: "#0F3A68"
  brand-gold: "#F5D042"
  light:
    primary: "#002448"
    on-primary: "#FFFFFF"
    primary-container: "#0F3A68"
    on-primary-container: "#FFFFFF"
    secondary: "#715D00"
    on-secondary: "#FFFFFF"
    secondary-container: "#FDD749"
    on-secondary-container: "#231B00"
    tertiary: "#3B1B00"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#5B2D00"
    on-tertiary-container: "#FFDCC4"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFFFFF"
    on-background: "#0B1C30"
    surface: "#FFFFFF"
    surface-dim: "#EFF4FF"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8F9FF"
    surface-container: "#EFF4FF"
    surface-container-high: "#E5EEFF"
    surface-container-highest: "#DCE9FF"
    on-surface: "#0B1C30"
    surface-variant: "#DFE2EC"
    on-surface-variant: "#43474F"
    outline: "#737780"
    outline-variant: "#C3C6D0"
    inverse-surface: "#213145"
    inverse-on-surface: "#EAF1FF"
    inverse-primary: "#A5C8FF"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#A5C8FF"
    on-primary: "#00315E"
    primary-container: "#0F3A68"
    on-primary-container: "#D4E3FF"
    secondary: "#E8C436"
    on-secondary: "#3B2F00"
    secondary-container: "#BF9E00"
    on-secondary-container: "#231B00"
    tertiary: "#FFB780"
    on-tertiary: "#4E2600"
    tertiary-container: "#5B2D00"
    on-tertiary-container: "#FFDCC4"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#031427"
    on-background: "#D3E4FE"
    surface: "#031427"
    surface-dim: "#031427"
    surface-bright: "#2A3A4F"
    surface-container-lowest: "#000F21"
    surface-container-low: "#0B1C30"
    surface-container: "#102034"
    surface-container-high: "#1B2B3F"
    surface-container-highest: "#26364A"
    on-surface: "#D3E4FE"
    surface-variant: "#43474F"
    on-surface-variant: "#C3C6D0"
    outline: "#8D919A"
    outline-variant: "#43474F"
    inverse-surface: "#D3E4FE"
    inverse-on-surface: "#213145"
    inverse-primary: "#3C6090"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A dual-sans strategy balances authoritative civic headlines with effortless long-form readability. **Wix Madefor Display** gives hero banners, navigation links, and section titles crisp geometric presence. **Instrument Sans** handles article summaries, metadata, and form controls with open counters and clean legibility. **Spline Sans Mono** supports tabular dates and document codes.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 44px
    fontWeight: 800
    lineHeight: 52px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 30px
    fontWeight: 800
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Wix Madefor Display"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The portal uses a **Fixed-Max-Width Grid** (`1200px` centered container) on desktop (`1280px`) with generous horizontal margins and a 2-column or 3-column editorial grid depending on content density. Mobile views collapse cleanly to a single column with `16px`–`24px` outer padding. An `8px` base rhythm governs all gaps and section padding.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **clean white surfaces, crisp hairline dividers, and tonal surface steps** rather than heavy drop shadows. The top navigation bar sits flush on white with a solid navy top-edge indicator above the active item and a thin divider line on interior pages. Cards and form panels use `surface-container-low` or subtle `outline-variant` borders to separate content cleanly.

## Shapes

Rectangular geometry with modest, approachable corner rounding keeps the portal structured and official without feeling rigid. Buttons and news thumbnails use `sm` (`4px`) to `md` (`8px`) radii, while social icons and carousel indicators use `full` (`9999px`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Navigation links, article cards, and buttons respond within `120ms` using color and subtle opacity or transform shifts; nothing loops or animates layout properties.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Formal, warm, and community-oriented Indonesian civic voice (*Inspirasi Lintas Generasi*). Avoid bureaucratic jargon where clear Indonesian works.
- **Capitalisation:** Title Case for navigation items (`Pawarta`, `Opini`, `Profil`, `Literatur`, `Kontak`) and article headlines; uppercase tracked-out headings for primary page section titles (`PAWARTA IPeKB JAWA TENGAH`).
- **Button labels:** Clear verb-noun phrases (`Baca Artikel`, `Baca Selengkapnya`, `Unduh Dokumen`, `Kirim Pesan`).
- **Dates & numbers:** Indonesian `DD/MM/YYYY` format (`28/10/2025`) with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
