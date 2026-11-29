# Decisions log

Running log for the overnight build of the PAIDI website. Newest decisions are added at the bottom of each section.

## Plan

1. **Scaffold**: Astro 7 (static), TypeScript, Tailwind 4, fonts, config, repo wiring.
2. **Global system**: tokens, base styles, motion utilities, the reusable components, header and footer.
3. **Home hero**: the particle Philadelphia skyline (Three.js) with its static SVG fallback.
4. **Home sections and the other pages**: services, approach, about, FAQ, contact, privacy, 404.
5. **One-pager**: print stylesheet plus a build-time PDF.
6. **Verify and polish**: screenshots at 375 / 768 / 1280 / 1920, reduced motion, no-JS, keyboard, console, Lighthouse, banned-word scan.
7. **Docs**: README, PLACEHOLDERS.md, final notes here.

Each stage is pushed to `main` on GitHub when it is done.

## Decisions

### Process

- **No questions asked.** The founder is asleep and the brief says not to stop. Ambiguities are resolved here.
- **Impeccable skill.** The design skill installed on this machine was loaded. Its interview and direction-roll steps were skipped because the brief pins the visual world and the first viewport in full. `PRODUCT.md` is written from the brief alone and says so.
- **Section labels and indexes stay.** The skill's quality floor discourages a small label above a heading and decorative `_01` indexes. The brief asks for both by name (`● HOW WE WORK`, `BUILD_03`), so the brief wins.

### Stack

- **Astro 7.4, Tailwind 4.3** (via `@tailwindcss/vite`; the old `@astrojs/tailwind` integration is retired), **TypeScript 6** (the newest version `@astrojs/check` supports; TypeScript 7 is not yet accepted by it).
- **No UI framework.** Every interactive piece is a small vanilla-TS module, so no Preact island was needed.
- **No GSAP.** CSS plus one IntersectionObserver module covers every motion in the brief.

- **Vite is pinned to 8.3.8 and Rolldown to 1.2.19** (`overrides` in `package.json`). Windows Application Control on the build laptop blocks the native binary of the newest Rolldown (1.3.4, which Vite 8.4 needs), so `astro build` could not start. The policy was left alone; 1.2.19 is the newest version it allows and is inside the range Astro 7.4 accepts. Remove the two overrides once newer builds are allowed on that machine.

### Hosting and paths

- **`public/CNAME.example` instead of a commented `public/CNAME`.** GitHub Pages reads a `CNAME` file literally, so one containing comments would break the custom domain. The example file holds the instructions and has no effect until it is replaced by a real `CNAME`.

- **Base path defaults to `/paidi_website/`**, not the brief's example `/paidi_site/`, because the repository is `akashyap-1/paidi_website` and a project page is served from the repository name. Override with `PUBLIC_BASE_PATH`.
- **Site URL defaults to `https://akashyap-1.github.io`.** Override with `PUBLIC_SITE_URL`.
- **GitHub Pages was not switched on.** The deploy workflow is in place and builds on every push, but it only deploys once Pages is enabled in the repository settings (Settings → Pages → Source: GitHub Actions). Turning a public website live is left to the team; until then the workflow skips the deploy step instead of failing.

### Colour

- **Tokens come from the CRM repo** (`paidi_crm/src/index.css`), which was readable locally:

  | Token | Value | CRM source |
  |---|---|---|
  | `--navy-900` | `#12283B` | `--color-navy` |
  | `--navy-700` | `#1F4E79` | `--color-depth-8` |
  | `--blue-500` | `#38729B` | `--color-depth-6` |
  | `--blue-300` | `#8FBAD3` | `--color-depth-3` |
  | `--blue-100` | `#CFE3EE` | `--color-depth-1` |
  | `--ice-50` | `#EEF5FA` | brief value (no CRM equivalent) |
  | `--ink` | `#0E1C2B` | brief value |
  | `--muted` | `#4D5F6D` | `--color-mute` |

  `--blue-500` uses depth-6 rather than the lighter depth-5 so links and small labels pass WCAG AA on white.

### Content and placeholders

- **Placeholder format.** `TODO: text` or `TODO[note for the team]: text`. The text after the colon is what a production build shows, so every placeholder is written to read sensibly on a half-finished deploy. Where the brief gave an example line (hero, CTA band), that example is the interim text. Where the brief said the team must write the copy (ethics commitments, FAQ answers, bios), the interim text is neutral ("Commitment one", "Answer to come.") and no claim is invented.
- **Hero headline is short on purpose.** "Practical AI for small teams." sets in two lines at every width and leaves the skyline clear. "Built in Philadelphia." moved to the subhead. A much longer headline will start to overlap the towers on laptops.
- **Testimonials render as placeholders** ("Client quote to come."), two visible and one hidden, as the brief asked. No quote is invented. They should be replaced or hidden before launch; the section removes itself when every card is hidden.
- **Service copy is first-draft, not placeholder,** as the brief asked. Group intro lines are placeholders.
- **Three services carry a short HUD note** ("You hit send", "A person decides", "Queued, not posted") drawn with a leader line on desktop. This is the brief's "leader lines on two or three cards". The notes live in `site.ts` (`hud`).
- **Home preview shows the first four services,** as specified: the two Communication and two Meetings items.
- **FAQ structured data is not emitted yet.** It is generated from content and skips placeholder answers. All twelve answers are placeholders, so there is nothing to emit; it appears on its own as answers are written.
- **No school, age, pricing, mission or client-project content** appears anywhere. `npm run verify` scans the built HTML for the banned words and for price-like strings.
- **Ben Franklin Technology Partners** appears once, as the organisation in Jonathon Beschen's role line, with his title still to be added.

### Design

- **One approval card, slightly more opaque.** Frosted cards use the brief's `rgba(255,255,255,.55)`. The hero approval card uses `.74` because it sits on the densest part of the skyline and its text has to stay readable.
- **Shadows fall down and to the right** everywhere (a small positive x offset was added to the brief's card shadow) to match the single upper-left light.
- **Frosted glass is used only on:** the approval card, the service cards (home preview and Services), testimonial cards, the Services callout, person name plates, the booking-pending card and the form success state. The mobile menu overlay is frosted as the brief specifies. Nothing on the one-pager is frosted.
- **The RGB-split flash** is on one section per page: the ethics section on Home and on Approach.
- **Skyline composition.** The tall cluster sits in the right 40% of the frame so the headline never crosses a tower. The foreground layer is a suspension-bridge edge (centre) and a rooftop with a water tank (right). All silhouettes are hand-authored polygons in `src/lib/skyline.ts`.
- **Tablet hero.** Between 768 and 1099px the skyline frame is larger and anchored to the right so the towers stay in view, and the foreground layer is dropped along with the HUD labels. Below 768px the particle count is 40% of desktop; tablets use 70%.
- **HUD labels need room.** They appear from 1100px up.
- **Section labels use an `h2`** where there is no separate headline (FAQ groups, Services groups, "Other members"), so the heading outline stays logical.
- **Ice is the field wherever frosted cards sit** (the service groups, the team section, the Contact columns). The brief names `--ice-50` for section backgrounds, and a frosted card on pure white has nothing to separate it from the ground. Page heroes, the logo strip, the process, advisors, FAQ and privacy sections stay white.
- **The footer button says "Pick a time"** rather than repeating the "Book an intro call" headline directly above it. The headline is the brief's wording.
- **Contact column labels are `OPTION_01` and `OPTION_02`** so they do not repeat the two headings beneath them word for word.
- **The scroll rail is hidden over the home hero** so it never sits on the skyline, and again over the footer.
- **The Contact page has no CTA band,** since it is where every CTA leads.

### Performance and accessibility

- **The particle skyline runs in a Web Worker** on an `OffscreenCanvas`. Loading Three.js and compiling shaders on the main thread cost about 1.8s of blocking time in Lighthouse's mobile emulation (performance 72). In the worker the page stays responsive and the score is 94. Browsers without `OffscreenCanvas` run the same code on the main thread; without WebGL the static SVG stays.
- **Three.js is about 129KB gzipped** and is the only large script. Everything else on Home is under 5KB. It loads after `load` plus an idle callback, and never on reduced motion, Save-Data or 2G/3G connections.
- **The hero headline does not wait for anything.** It is plain HTML and its entrance is a CSS-only partial wipe, so it is the LCP element and paints at once.
- **Fonts are limited to the Latin and Latin Extended subsets.** The "→" in one service title is outside those subsets and falls back to the system font.
- **Team photos:** `src/assets/team/` is optimized by Astro's `<Image />`. `public/team/` (the path in the brief) also works but is served unoptimized, because Astro cannot process files in `public/`.
- **Mobile menu** is a native `<dialog>` opened with `showModal()`: Esc, focus return and an inert background come from the browser, with an explicit Tab wrap added. Without JavaScript the MENU link jumps to the footer navigation.
- **The contact form without JavaScript** posts to `mailto:` with the browser's own validation.

### One-pager

- **"Download PDF"** links to `paidi-one-pager.pdf` when that file exists at build time and falls back to `window.print()` when it does not. A separate `[ PRINT ]` button always prints. The PDF is committed in `public/` so the link works even when CI cannot run Chromium.
- **Capability descriptions are cut to their first sentence** on the sheet so everything fits one Letter page.

## Verification record

Run on the production build served under `/paidi_website/` on 2026-11-29.

| Check | Result |
|---|---|
| `astro check` and `npm run build` | 0 errors, 0 warnings, 0 hints; 9 pages |
| Links, assets, fonts, PDF under the sub-path | all resolve (`npm run verify`) |
| Console errors | none on any page at 375, 768, 1280, 1920 |
| Horizontal scroll | none at any width |
| Reduced motion | all content visible at once; particle skyline not loaded; static SVG shown |
| JavaScript disabled | headline, navigation, content and footer readable; static skyline shown; form falls back to `mailto:` |
| Keyboard | menu overlay (open, focus trap, Esc, scroll lock, focus return), accordions, form validation, form success and error states |
| Tap targets at 375px | all at least 44px |
| Banned words, "high school", "student", `$` | none in built HTML |
| Home JavaScript | 134KB gzipped in total (budget 200KB) |
| GitHub Actions build (Linux) | passing |

### Lighthouse (mobile emulation, CLI v13)

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/` | 94 | 100 | 100 | 100 | 1.5s | 290ms | 0 |
| `/about/` | 94 | 100 | 100 | 100 | 1.4s | 290ms | 0 |

The LCP element on Home is the hero `<h1>`, not the canvas. These were measured on the build laptop with software WebGL. An earlier run of `/about/` scored 100 with 0ms blocking time, so expect a few points of run-to-run variation.

### Not verified

- **Real devices.** Everything above ran in headless Chromium. Safari, Firefox and physical phones were not tested.
- **The live form and booking paths.** No endpoint or booking URL is configured, so the form post was tested against a stand-in endpoint and the Cal.com/Calendly embed was not exercised against the real services.
- **Real photos and logos.** None were supplied, so the photo and logo treatments were only seen in their placeholder state.
- **The deploy step.** GitHub Pages is not enabled, so the workflow has only been seen building, not deploying.

## Design review

An independent reviewer (a separate agent with no access to the build conversation) judged the screenshots against the brief and returned eight fixes. All eight were applied and rescored as resolved; the final disposition was "ship". That verdict covers those eight fixes, not a second full review.

1. The CTA and ethics headlines set as four short lines in a narrow column. They now set in two balanced lines from 768px up.
2. Straight apostrophes in display type ("don't") became typographic ones.
3. Service card titles did not line up across a row. Titles now sit a fixed distance under the index.
4. The FAQ index wrapped its labels in a two-column grid. It is now one item per line, sticky on desktop.
5. "Book an intro call" appeared as a footer heading directly above a button with the same words. See "The footer button says" above.
6. A mono path line above interior headlines, which the brief did not ask for, was removed.
7. Ice as the main field on Services, About and Contact was kept, with the reason recorded above.
8. The scroll rail sat on top of the hero towers. It now appears once the hero has scrolled past.

`DESIGN.md` and `.impeccable/design.json` were then written from the finished build by a second agent. Its qualitative wording (the "Cold Light on White" name, colour display names) was derived from the brief without an interview and is provisional. It flagged three things that are deliberate: the 404 headline scrambles because the brief asks for exactly that; HUD labels carry a white text halo so they stay readable over particles (it is a legibility backing, not a second glow); and the scrolled header is frosted as the brief specifies.

Two ceiling notes were also acted on: the approval card is larger from 1600px up, and the footer wordmark is more visible on phones. Two were left: frosted cards read as plain panels on a flat ice ground, and the right half of the process, ethics and CTA sections is empty by design.

## Round 2: founder feedback (2026-11-29)

The founder reviewed the first build and asked for more motion, a live deploy, and a list of layout fixes. Where this feedback differs from the original brief, the feedback wins.

### Motion and 3D

- **The skyline answers the cursor.** Particles within about 150 frame units of the pointer are pushed aside and settle back (near layers move most). It works anywhere over the hero, including over the text, and on touch while a finger is down.
- **Five 3D particle landmarks** were added, all hand-built from lathes, boxes and lines in `src/lib/object-shapes.ts`: the Liberty Bell (with its crack), City Hall, One and Two Liberty Place, the Ben Franklin Bridge and the Comcast towers. Each assembles when it scrolls into view, turns slowly, leans toward the cursor and parts its points around it.
- **Where they are:** the bell closes every page in the CTA band and sits in the Contact hero; City Hall is under the "What we can build" heading on Home and in the About hero; Liberty Place is in the Services hero (replacing the faint still skyline the brief specified there); the bridge is in the Approach hero; the Comcast towers are in the FAQ hero. Interior hero objects show from 900px up; the CTA bell shows at every width.
- **One worker file runs every scene**, so Three.js is still a single download (Home JavaScript is 140KB gzipped, budget 200KB). Objects load only when near the viewport and pause when off screen.
- **Reduced motion:** the skyline stays the static SVG; each object draws one still frame and ignores the pointer.
- **The bridge rocks instead of spinning,** because a long object seen end-on disappears.

### Layout

- **Section spacing is tighter.** `--section-y` went from `clamp(84px, 11vw, 156px)` to `clamp(56px, 7vw, 104px)`, below the brief's 120 to 160px, at the founder's request.
- **Side nav.** It is now a column of dots in the page gutter with no labels at rest; a label appears only for the dot being hovered or focused. It hides over the home hero and over the footer. The current section is the last one whose top has passed a line 35% down the viewport, which replaced an observer that could mark the wrong section. "Clients" was dropped from it (the strip is too short to be a stop).
- **One call to action per page.** The footer no longer has its own "Book an intro call" heading and button (this drops a line of the original brief). On Services, "Don't see your workflow?" became the closing band's headline instead of a separate card above it. Contact has no closing band.
- **Footer.** Link labels stay on one line and columns align at the top. "Privacy" appears once, under Resources.
- **Secondary links are all `[ BRACKETS ]`** now, including the one-pager link. Step numbers are `_01` everywhere, and the one-pager uses the same `BUILD_` and `ETHICS_` numbers as the site.
- **Hero.** The skyline fades out at both sides and at the ground, and the hero fades into the white section below. The rightmost tower was shortened and the rooftop detail by the approval card removed. The approval card is nearly opaque (0.94) and wider.
- **Client logos.** The "Trusted by" strip under the hero now spreads its logos across the full width. The same logos also sit at the bottom of the Approach page's process section ("Teams we have worked with"). No separate page was made.
- **Timeline.** The line runs from the first node to the last and stops.
- **Services.** "Works with" blocks are pinned to the card bottom with a fixed minimum height, so dividers align across a row. Tool lists use a dot list that cannot start or end a line with a dot. Every group has one HUD note, anchored at the bottom of its first card.
- **Ethics counts.** Home now shows the first three of the five commitments (the same items, numbered `ETHICS_01` to `03`) with a link reading "Read all five commitments", instead of three separate teaser points.
- **About.** "Other members" and "Advisors" share one row as two lists of the same kind. LinkedIn icons are larger, navy, and ringed; a dashed ring marks a link that is not set yet.
- **FAQ.** The category list highlights the group being read. "Cost" moved ahead of "After launch" so the page does not end on a one-question group.
- **Contact.** The left column now also shows the first three process steps ("What happens next"). The "(optional)" tag matches the other labels.
- **Approach.** Step titles wrap naturally instead of being balanced into uneven halves.

### Not changed

- **"Jonathon Beschen"** is spelled as in the brief. The feedback suggested it may be "Jonathan"; it needs confirming.
- **The one-pager's web line** shows the GitHub Pages address until a custom domain is set.
- **`DESIGN.md`** was written before this round and does not yet describe the 3D objects or the new footer and side nav.

### Deploy

GitHub Pages was enabled at the founder's request (source: GitHub Actions). Every push to `main` now deploys to https://akashyap-1.github.io/paidi_website/.
