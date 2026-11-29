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
