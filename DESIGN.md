---
name: PAIDI
description: Light, cold, precise marketing site for a Philadelphia AI automation consultancy. White ground, navy and blues, frosted glass and mono HUD labels.
colors:
  navy-900: "#12283b"
  navy-700: "#1f4e79"
  blue-500: "#38729b"
  blue-300: "#8fbad3"
  blue-100: "#cfe3ee"
  ice-50: "#eef5fa"
  white: "#ffffff"
  ink: "#0e1c2b"
  muted: "#4d5f6d"
  line: "rgba(31, 78, 121, 0.14)"
  line-strong: "rgba(31, 78, 121, 0.28)"
typography:
  display-hero:
    fontFamily: "Figtree, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(48px, 8vw, 120px)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  display-page:
    fontFamily: "Figtree, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(42px, 6.4vw, 96px)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  display-section:
    fontFamily: "Figtree, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(32px, 4.5vw, 64px)"
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: "-0.018em"
  title-card:
    fontFamily: "Figtree, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(20px, 1.7vw, 24px)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Figtree, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(18px, 1.5vw, 22px)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  xs: "2px"
  sm: "4px"
  md: "6px"
  full: "50%"
spacing:
  gutter: "clamp(20px, 5vw, 72px)"
  section-y: "clamp(84px, 11vw, 156px)"
  header-h: "68px"
components:
  button-primary:
    backgroundColor: "{colors.navy-900}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.navy-700}"
    textColor: "{colors.white}"
  button-primary-disabled:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.white}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.navy-900}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "rgba(255, 255, 255, 0.6)"
    textColor: "{colors.navy-900}"
  button-on-navy:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy-900}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
    height: "48px"
  button-on-navy-hover:
    backgroundColor: "{colors.blue-100}"
    textColor: "{colors.navy-900}"
  button-sm:
    padding: "0 18px"
    height: "44px"
  button-bracket:
    backgroundColor: "transparent"
    textColor: "{colors.navy-900}"
    typography: "{typography.label}"
    padding: "0 4px"
    height: "44px"
  button-bracket-hover:
    textColor: "{colors.navy-700}"
  button-bracket-light:
    textColor: "{colors.white}"
  button-bracket-light-hover:
    textColor: "{colors.blue-100}"
  frost-card:
    backgroundColor: "rgba(255, 255, 255, 0.55)"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "clamp(22px, 2.2vw, 32px)"
  frost-card-hover:
    backgroundColor: "rgba(255, 255, 255, 0.72)"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
    height: "50px"
  section-label:
    textColor: "{colors.navy-700}"
    typography: "{typography.label}"
  nav-link:
    textColor: "{colors.navy-900}"
    typography: "{typography.label}"
    height: "44px"
  nav-link-hover:
    textColor: "{colors.navy-700}"
---

# Design System: PAIDI

## Overview

**Creative North Star: "Cold Light on White"**

This file was written by scanning the finished build. The qualitative wording (the north star name, colour names, elevation and component philosophy) was derived from the client's written brief without an interview, so treat that wording as provisional until the team confirms it. The token values are taken from `src/styles/global.css` and are not provisional.

The brief's own description is the system: "A light, cold, precise world: frosted glass and fine HUD details on clean white, with the editorial scale and section structure of a scroll-story site. Light mode only." The ground is white, colour comes from one navy and a ramp of blues shared with the PAIDI CRM, and hierarchy comes from the size and weight of Figtree against small uppercase IBM Plex Mono labels. A single light sits at the upper left, so every shadow falls down and to the right.

Pages are built as tall sections with one large headline each, separated by 1px hairlines or by a switch from white to ice. Detail is fine and sparse: a 32px dot grid behind heroes and the closing band, mono labels with `//` prefixes and `_01` or `BUILD_03` indexes, 1px leader lines, and four-corner brackets that appear on hover. The site refuses orange, purple, neon and rainbow gradients, serif type, fake dashboards, icon-in-circle card rows, emoji icons, glowing orbs and stock robot art.

**Key Characteristics:**
- White ground with ice (`ice-50`) fields; navy appears as text, the primary button and the footer.
- Two families only: Figtree for everything read, IBM Plex Mono for labels.
- Display type runs from 32px to 120px at weight 600 with tight tracking; labels stay at 11 to 13px.
- Frosted glass is reserved for named cards and sits on ice, not on white.
- Shadows are soft, navy-tinted and offset to the lower right.
- Motion is slow with one ease-in-out curve. Nothing bounces.
- One product detail on the whole site: the approval card in the home hero.

## Colors

A cold palette of one navy, four blues and three neutrals, with no warm hue anywhere.

### Primary
- **Deep Navy** (`navy-900`): headings, the primary button, the footer ground, filled timeline nodes, the open state of the FAQ toggle.
- **Depth Navy** (`navy-700`): hover state of the primary button, section label text, HUD label text, corner brackets, the closest skyline layer.

### Secondary
- **Signal Blue** (`blue-500`): the one accent. The accent phrase in a headline, the label dot, `//` slashes, `_01` and `BUILD_03` indexes, bracket characters, text links, leader lines and the focus ring. Chosen over a lighter CRM blue so links and small labels pass WCAG AA on white.
- **Mist Blue** (`blue-300`): the middle skyline layer, the quotation mark on testimonial cards, column titles and link hover on the navy footer, the scrollbar thumb.
- **Pale Blue** (`blue-100`): the far skyline layer, text selection, body text on the navy footer, the hover fill of the white button on navy.

### Neutral
- **White** (`white`): the page ground, input fields, text on navy.
- **Ice** (`ice-50`): the field colour for any section that holds frosted cards, the closing band, portrait placeholders.
- **Ink** (`ink`): body copy and ledes.
- **Slate** (`muted`): secondary copy inside cards, timeline text, the disabled button.
- **Hairline** (`line`): 1px section rules, card dividers, FAQ row rules.
- **Strong Hairline** (`line-strong`): input borders, the secondary button border, the timeline track.

### Named Rules
**The Blues Only Rule.** Colour comes from navy and blue. No orange, purple, neon, magenta or rainbow gradient appears anywhere, including state colours: form errors use navy with a 3px inset bar, not red.

**The White Ground Rule.** The page ground is white, never cream or buff. Ice is a section field, not a page background.

**The One Accent Phrase Rule.** A headline may set one phrase in Signal Blue. The rest of the headline stays Deep Navy.

## Typography

**Display Font:** Figtree (with ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif)
**Body Font:** Figtree (same stack)
**Label/Mono Font:** IBM Plex Mono (with ui-monospace, SFMono-Regular, Menlo, Consolas, monospace)

**Character:** One geometric sans carries headlines and body, so contrast comes from size and weight alone. The mono face is an instrument voice: small, uppercase, tracked, never used for sentences. Both families are self-hosted, Latin and Latin Extended subsets only.

### Hierarchy
- **Display hero** (600, `clamp(48px, 8vw, 120px)`, 0.95, -0.02em): the home hero headline only.
- **Display page** (600, `clamp(42px, 6.4vw, 96px)`, 0.98, -0.02em): interior page heroes, the closing band, the home ethics headline.
- **Display section** (600, `clamp(32px, 4.5vw, 64px)`, 1.03, -0.018em): section headlines.
- **Title** (600, `clamp(20px, 1.7vw, 24px)`, 1.2, -0.01em): card titles, timeline steps, FAQ questions (18 to 22px).
- **Lede** (400, `clamp(18px, 1.5vw, 22px)`, 1.5): the paragraph under a hero or section headline, capped at 52ch.
- **Body** (400, 17px, 18px from 1024px up, 1.6): running copy, capped at 60ch. Card copy drops to 16px at 1.55 in Slate.
- **Label** (IBM Plex Mono 500, 12px, 0.04em, uppercase, 1.4): section labels, nav links, indexes, HUD labels, form labels, bracket buttons. An 11px small and a 13px large step exist.

### Named Rules
**The Scale And Weight Rule.** Hierarchy comes from size and weight. Headings are all weight 600; colour, italics and underlines do not rank content.

**The No Serif Rule.** No serif face appears anywhere, including quotes and the one-pager.

**The Mono Scrambles Rule.** Only mono labels run the scramble effect (about 400ms of random glyphs, then a left to right resolve). Headlines and body never scramble.

## Layout

Content sits in one centred column, `min(100% - 2 × gutter, 1320px)`, with a fluid gutter (`gutter`). Sections take a fluid vertical padding (`section-y`); the closing band is taller at `clamp(96px, 13vw, 184px)`. The fixed header is 68px (`header-h`) and anchor scrolling offsets by that plus 24px.

Text is left-aligned throughout. From 1100px, sections with cards split into an asymmetric two-column grid (5fr / 7fr on Home, 4fr / 8fr on Services) with the intro column sticky under the header. Card grids are one column on phones and two from 640px. The process timeline is vertical below 900px and a five-column row above it. The footer columns go from two to four at 768px.

The home hero is at least `100svh` with the headline in the upper left and the skyline along the bottom, tall towers to the right. HUD labels and leader lines appear only from 1100px. The desktop nav replaces the `[ MENU ]` button at 960px; below that a full-screen dialog holds the nav at 34 to 56px.

Sections are separated by 1px Hairline rules or by a change from White to Ice. A 32px dot grid (1px dots at 12% Depth Navy) sits behind heroes, the closing band and the menu overlay. Tap targets are at least 44px.

Tailwind breakpoint tokens are 640, 768, 1024, 1280 and 1600px. Component styles also use local breakpoints at 480, 560, 700, 800, 900, 960, 1000 and 1100px.

## Elevation & Depth

The system is lightly lifted. Most surfaces are flat and divided by hairlines; depth appears only on frosted cards and the primary button. One light source sits at the upper left: heroes and the closing band carry a white radial highlight in that corner, and every shadow has a positive x and y offset so it falls down and to the right. Shadows are tinted Deep Navy, never neutral black.

Frosted glass is `rgba(255, 255, 255, 0.55)` with `backdrop-filter: blur(16px) saturate(120%)`, a 1px border at 12% Depth Navy and a 1px white inset top edge. Where blur is unsupported the fill becomes 92% white. Plates over photos and the hero approval card raise the fill to 0.72 and 0.74 so text stays readable.

### Shadow Vocabulary
- **Card** (`0 1px 0 rgba(255, 255, 255, 0.8) inset, 6px 20px 50px -20px rgba(18, 40, 59, 0.18)`): every frosted card at rest.
- **Lift** (`0 1px 0 rgba(255, 255, 255, 0.8) inset, 10px 28px 60px -22px rgba(18, 40, 59, 0.26)`): interactive frosted cards on hover or focus-within, with a 4px rise.
- **Button** (`4px 10px 24px -12px rgba(18, 40, 59, 0.55)`, hover `6px 14px 28px -12px rgba(18, 40, 59, 0.5)`): the primary button on light ground. Removed on navy.
- **Ice glow** (`0 0 24px rgba(143, 186, 211, 0.45)`): the status dot on the approval card.

### Named Rules
**The Upper-Left Light Rule.** Every shadow falls down and to the right. A shadow with a zero or negative x offset is wrong.

**The Ice Glow Rule.** The only glow is the soft ice glow, used on a small point of light. No coloured halos, no glowing orbs.

**The Frost On Ice Rule.** Frosted glass is used only on named cards (service cards, testimonial cards, the Services callout, person name plates, the booking-pending card, the form success state, the approval card) plus the scrolled header and the menu overlay. A section that holds frosted cards uses the Ice field, because frost on plain white has nothing to separate from.

## Shapes

Corners are small and consistent: 6px on cards, portraits and placeholders, 4px on buttons and inputs, 2px on focus outlines and tiny tags. Full circles are used only for points: the 6px label dot, timeline and rail nodes, avatars and the FAQ toggle. Nothing is pill-shaped.

Lines are 1px. Borders are either a Hairline rule on one side or the faint frost border; resting cards do not carry a visible full outline. On hover and focus-within, interactive cards show four L-shaped corner brackets (10px arms, 1px, Depth Navy) that ease outward by 4px.

Icons are thin line icons (1.5px stroke, 24px grid, round caps) in `currentColor`, used rarely: arrows in buttons, LinkedIn, check, download, mail, print. The skyline is drawn from dots in three depth layers (Pale Blue far, Mist Blue middle, Depth Navy close), and the footer wordmark uses the same dot construction.

### Named Rules
**The Brackets Not Borders Rule.** Hover is shown with four corner brackets, not by drawing or darkening a full border.

## Components

Controls are quiet and exact: small radii, 1px lines, transitions of 0.3 to 0.5s on one ease-in-out curve (`cubic-bezier(0.6, 0, 0.2, 1)`). The global focus style is a 2px Signal Blue outline with a 3px offset (Mist Blue on the navy footer).

### Buttons
- **Shape:** slightly rounded (4px), 48px tall, 22px side padding, Figtree 600 at 16px. A small size is 44px tall with 18px padding at 15px.
- **Primary:** Deep Navy fill, white text, Button shadow. Hover moves the fill to Depth Navy and deepens the shadow; active presses down 1px; disabled is Slate with no shadow. An optional 16px arrow slides 3px right on hover.
- **Secondary:** transparent with a Strong Hairline border and navy text. Hover darkens the border to Deep Navy and adds a 60% white fill.
- **On navy:** white fill, navy text, no shadow. Hover fills Pale Blue.
- **Bracket button:** the secondary action. Mono label between `[` and `]` in Signal Blue, 44px tall, no fill or border. On hover the brackets slide 4px apart. A light variant (white text, Mist Blue brackets) is for navy ground.

### Cards / Containers
- **Corner Style:** 6px.
- **Background:** frosted white at 55%, on an Ice field.
- **Shadow Strategy:** Card at rest, Lift on hover for interactive cards (see Elevation & Depth).
- **Border:** 1px at 12% Depth Navy; corner brackets on hover.
- **Internal Padding:** `clamp(22px, 2.2vw, 32px)`; testimonial cards `clamp(24px, 2.6vw, 40px)`.
- **Content pattern:** a mono index in Signal Blue (`BUILD_03`), a Title, 16px Slate copy, and on Services a mono "Works with" line above a Hairline rule.

### Inputs / Fields
- **Style:** white fill, 1px Strong Hairline border, 4px radius, at least 50px tall, 16px text. Labels are mono with a Signal Blue `//` prefix.
- **Hover / Focus:** border turns Signal Blue on hover. Focus shows the 2px Signal Blue outline at 2px offset and a Deep Navy border.
- **Error:** Deep Navy border with a 3px inset navy bar on the left, and a 14px navy message prefixed by a mono `!`. No red.

### Navigation
- **Header:** fixed, 68px. Transparent at the top of the page, then frosted (78% white, 16px blur, Hairline bottom rule) after 40px of scroll.
- **Links:** mono labels in Deep Navy. A 1px Signal Blue underline draws in from the left on hover and stays for the current page.
- **Mobile:** below 960px a `[ MENU ]` bracket button opens a full-screen frosted dialog (86% white, 24px blur, dot grid) with large Figtree links, mono `_01` indexes and a full-width primary button.
- **Footer:** Deep Navy ground, white links, Mist Blue mono column titles, a large dot-matrix wordmark at low opacity, and a mono legal line.

### Section Label
A 6px Signal Blue dot and a mono label in Depth Navy above a section headline. Pinned by the client brief by name. The label text scrambles once when it enters view. At most one section per page adds a 250ms two-tone split flash to its label.

### HUD Label
A mono 11px label with a 1px Signal Blue underline, joined to an anchor dot and ring by a 1px leader line that draws in over 0.9s. Used only in the home hero and on two or three Services cards, and only from 1100px.

### Timeline
Five steps on a 1px Strong Hairline track with 13px circular nodes. On entry a Deep Navy line runs along the track and the nodes fill in sequence, 260ms apart.

### FAQ Item
A native `<details>` row divided by Hairline rules. The question is a Title; the toggle is a 32px outlined circle whose plus rotates 45 degrees and inverts to Deep Navy when open. Height animates over 420ms.

### Approval Card
The one product detail on the site: a small frosted card in the home hero with a mono status line, one sentence and two inert buttons. It is decorative (`aria-hidden`), enters 1.5s after load and drifts 8px on an 8s ease-in-out loop.

### Motion
Reveals fade in over 0.7s from 8px below with a 6px blur, staggered 60ms inside a group. Section headlines wipe in with a 0.9s clip-path. The hero headline paints at once and finishes a short wipe. Everything is visible without JavaScript, and `prefers-reduced-motion` removes all of it.

## Do's and Don'ts

### Do:
- **Do** keep the page ground white and use Ice only as a section field or behind frosted cards.
- **Do** take every colour from the navy and blue tokens, including error and status states.
- **Do** build hierarchy from Figtree size and weight: weight 600 for every heading, 400 for copy.
- **Do** set labels, indexes and nav in IBM Plex Mono 500, uppercase, 0.04em, 11 to 13px.
- **Do** offset every shadow down and to the right and tint it Deep Navy.
- **Do** show hover on cards with four corner brackets and a 4px lift.
- **Do** use `cubic-bezier(0.6, 0, 0.2, 1)` with durations of 0.3s or longer for transitions.
- **Do** keep content readable with JavaScript off and with reduced motion on.
- **Do** keep tap targets at 44px or more.

### Don't:
- **Don't** use cream, buff or any warm ground.
- **Don't** use orange, purple, neon or rainbow gradients.
- **Don't** use a serif face anywhere.
- **Don't** add any glow other than the soft ice glow.
- **Don't** put frosted glass on surfaces the brief did not name, or on plain white.
- **Don't** draw a full border to show hover; use the corner brackets.
- **Don't** scramble headlines or body copy; only mono labels scramble.
- **Don't** use bouncy, elastic or fast snappy motion.
- **Don't** add a second product detail; the hero approval card is the only one.
- **Don't** add fake dashboards, icon-in-circle card rows, emoji icons, glowing orbs or stock robot art.
- **Don't** add a dark mode. The site is light mode only.
