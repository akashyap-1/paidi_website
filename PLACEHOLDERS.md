# Placeholders

Everything the team still needs to supply before launch. This file is generated: run `npm run placeholders` to refresh it after editing.

- **74** copy placeholders in `src/content/site.ts`
- **6** LinkedIn links
- **8** missing asset files
- **5** environment variables not set

How placeholders work: a string in `src/content/site.ts` that starts with `TODO:` (or `TODO[note]:`) is a placeholder. In `npm run dev` it is outlined with a dashed line and a TODO tag. In a production build the text after the prefix is shown as-is. To finish one, replace the whole string with the real copy.

## Copy, by page

### Site-wide

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `brand.emailPending` | [108](src/content/site.ts#L108) | Set PUBLIC_CONTACT_EMAIL, e.g. hello@yourdomain.com | Email address to come |
| `ctaBand.headline` | [281](src/content/site.ts#L281) | Closing call-to-action headline, used on every page | Have a workflow that eats your week? |
| `seo.tagline` | [686](src/content/site.ts#L686) | Tagline for the shared social preview image | Practical AI for small teams. |

### Home (`/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `buildPreview.headline` | [175](src/content/site.ts#L175) | Home, "What we can build" headline | Small tools for the work that repeats. |
| `hero.headline` | [140](src/content/site.ts#L140) | Hero headline. The accent phrase below is set in blue wherever it appears in this line. | Practical AI for small teams. |
| `hero.subhead` | [144](src/content/site.ts#L144) | One-line subhead under the hero headline | We study how your team works, build the tool, then stay to watch it in use. Built in Philadelphia. |
| `processIntro.headline` | [181](src/content/site.ts#L181) | Home, "How we work" headline | Audit first. Build second. Then we watch it work. |
| `testimonials.headline` | [258](src/content/site.ts#L258) | Home, testimonials headline | In their words. |
| `testimonials.items[0].quote` | [262](src/content/site.ts#L262) | Real client quote, used with permission | Client quote to come. |
| `testimonials.items[0].name` | [263](src/content/site.ts#L263) | Client name | Client name |
| `testimonials.items[0].role` | [264](src/content/site.ts#L264) | Client title and company | Title, Company |
| `testimonials.items[1].quote` | [267](src/content/site.ts#L267) | Real client quote, used with permission | Client quote to come. |
| `testimonials.items[1].name` | [268](src/content/site.ts#L268) | Client name | Client name |
| `testimonials.items[1].role` | [269](src/content/site.ts#L269) | Client title and company | Title, Company |
| `testimonials.items[2].quote` | [272](src/content/site.ts#L272) | Real client quote, used with permission | Client quote to come. |
| `testimonials.items[2].name` | [273](src/content/site.ts#L273) | Client name | Client name |
| `testimonials.items[2].role` | [274](src/content/site.ts#L274) | Client title and company | Title, Company |

### Home (`/`) and Approach (`/approach/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `ethics.because` | [226](src/content/site.ts#L226) | Home teaser. One sentence that starts with "Because", team to write | Because we have already decided where a person stays in charge. |
| `ethics.why` | [230](src/content/site.ts#L230) | Approach page, the WHY paragraph under the ethics headline, team to write | A short paragraph on why clients can hand this worry to us, to be written by the team. |
| `ethics.commitments[0].title` | [234](src/content/site.ts#L234) | ETHICS_01 title, e.g. a human approves everything | Commitment one |
| `ethics.commitments[0].body` | [235](src/content/site.ts#L235) | ETHICS_01 body, two to three sentences | What this commitment means in practice, to be written by the team. |
| `ethics.commitments[1].title` | [238](src/content/site.ts#L238) | ETHICS_02 title, e.g. your data stays yours | Commitment two |
| `ethics.commitments[1].body` | [239](src/content/site.ts#L239) | ETHICS_02 body, two to three sentences | What this commitment means in practice, to be written by the team. |
| `ethics.commitments[2].title` | [242](src/content/site.ts#L242) | ETHICS_03 title, e.g. we say what the tool cannot do | Commitment three |
| `ethics.commitments[2].body` | [243](src/content/site.ts#L243) | ETHICS_03 body, two to three sentences | What this commitment means in practice, to be written by the team. |
| `ethics.commitments[3].title` | [246](src/content/site.ts#L246) | ETHICS_04 title, e.g. small pilots before anything bigger | Commitment four |
| `ethics.commitments[3].body` | [247](src/content/site.ts#L247) | ETHICS_04 body, two to three sentences | What this commitment means in practice, to be written by the team. |
| `ethics.commitments[4].title` | [250](src/content/site.ts#L250) | ETHICS_05 title, e.g. everyone affected gets a say | Commitment five |
| `ethics.commitments[4].body` | [251](src/content/site.ts#L251) | ETHICS_05 body, two to three sentences | What this commitment means in practice, to be written by the team. |
| `process[0].summary` | [189](src/content/site.ts#L189) | Home timeline, step 1, one sentence | A short call about the work that eats your week. |
| `process[0].body` | [190](src/content/site.ts#L190) | Approach page, step 1, two to three sentences | We start with a conversation about where your team loses time. You leave knowing whether there is something worth building. |
| `process[1].summary` | [196](src/content/site.ts#L196) | Home timeline, step 2, one sentence | We talk to the whole team, not just leadership. |
| `process[1].body` | [197](src/content/site.ts#L197) | Approach page, step 2, two to three sentences. Key point: we talk to the whole team, not just leadership. | We talk to the whole team, not just leadership, and watch how the work is done today. The people doing the work know where it breaks. |
| `process[2].summary` | [203](src/content/site.ts#L203) | Home timeline, step 3, one sentence | One small, clearly scoped pilot. |
| `process[2].body` | [204](src/content/site.ts#L204) | Approach page, step 3, two to three sentences | You get a written proposal for one small pilot: what it does, what it touches, and what stays in human hands. |
| `process[3].summary` | [210](src/content/site.ts#L210) | Home timeline, step 4, one sentence | Built inside the tools you already use. |
| `process[3].body` | [211](src/content/site.ts#L211) | Approach page, step 4, two to three sentences | We build the tool inside the software your team already uses and test it with the people who will rely on it. |
| `process[4].summary` | [217](src/content/site.ts#L217) | Home timeline, step 5, one sentence | We watch it in use for a week, then keep it running. |
| `process[4].body` | [218](src/content/site.ts#L218) | Approach page, step 5, two to three sentences | For the first week we watch the tool in real use and adjust it. After that we stay on to keep it working. |

### Services (`/services/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `services[0].intro` | [306](src/content/site.ts#L306) | Services, intro line for the Communication group | Email that is drafted for you and sent by you. |
| `services[1].intro` | [328](src/content/site.ts#L328) | Services, intro line for the Meetings and knowledge group | What was said in the room, logged where your team will find it. |
| `services[2].intro` | [350](src/content/site.ts#L350) | Services, intro line for the Documents group | First passes on the documents your team reads and writes every week. |
| `services[3].intro` | [372](src/content/site.ts#L372) | Services, intro line for the Growth and operations group | The recurring chores around running and growing the team. |
| `servicesPage.headline` | [289](src/content/site.ts#L289) | Services page headline | What we can build. |
| `servicesPage.subhead` | [292](src/content/site.ts#L292) | Services page subhead | Each of these is a small tool that fits into software your team already uses. A person approves whatever it produces. |

### Approach (`/approach/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `approachPage.headline` | [412](src/content/site.ts#L412) | Approach page headline | We learn the work before we touch it. |
| `approachPage.subhead` | [414](src/content/site.ts#L414) | Approach page subhead | Five steps, the same every time, and a person in charge at each one. |
| `approachPage.processHeadline` | [416](src/content/site.ts#L416) | Approach page, process section headline | Five steps from first call to a tool in daily use. |

### About (`/about/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `aboutPage.headline` | [424](src/content/site.ts#L424) | About page headline | A small team that builds small tools. |
| `aboutPage.intro` | [427](src/content/site.ts#L427) | About page, short paragraph about the company | PAIDI is a Philadelphia firm that builds practical AI automation for startups, professional firms and nonprofits. We keep projects small and keep a person in charge of every result. |
| `aboutPage.teamHeadline` | [429](src/content/site.ts#L429) | About page, team section headline | The people you will work with. |
| `advisors[1].role` | [470](src/content/site.ts#L470) | Add Jonathon's title in front, in the form 'Title, Ben Franklin Technology Partners' | Ben Franklin Technology Partners |
| `members[0].name` | [454](src/content/site.ts#L454) | Confirm full name | Raphy |
| `team[0].bio` | [439](src/content/site.ts#L439) | One-line bio for Advik | One-line bio to come. |
| `team[1].bio` | [446](src/content/site.ts#L446) | One-line bio for Neel | One-line bio to come. |

### FAQ (`/faq/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `faq[0].items[0].a` |  | FAQ answer: what PAIDI builds | Answer to come. |
| `faq[0].items[1].a` |  | FAQ answer: which teams we work with | Answer to come. |
| `faq[0].items[2].a` |  | FAQ answer: how a project starts | Answer to come. |
| `faq[0].items[3].a` |  | FAQ answer: typical project length | Answer to come. |
| `faq[1].items[0].a` |  | FAQ answer: data access | Answer to come. |
| `faq[1].items[1].a` |  | FAQ answer: human approval of every action | Answer to come. |
| `faq[1].items[2].a` |  | FAQ answer: NDAs | Answer to come. |
| `faq[1].items[3].a` |  | FAQ answer: where data is stored and processed | Answer to come. |
| `faq[2].items[0].a` | [516](src/content/site.ts#L516) | FAQ answer about cost. Do not publish a price here. | Answer to come. |
| `faq[3].items[0].a` |  | FAQ answer: maintenance | Answer to come. |
| `faq[3].items[1].a` |  | FAQ answer: support when something breaks | Answer to come. |
| `faq[3].items[2].a` |  | FAQ answer: ownership | Answer to come. |
| `faqPage.headline` | [480](src/content/site.ts#L480) | FAQ page headline | Questions teams ask us first. |

### Contact (`/contact/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `contactPage.headline` | [536](src/content/site.ts#L536) | Contact page headline | Tell us what eats your week. |
| `contactPage.book.line` | [541](src/content/site.ts#L541) | Contact page, one line under "Book an intro call" | A short call, no preparation needed. |
| `contactPage.message.line` | [551](src/content/site.ts#L551) | Contact page, one line under "Send a message" | Tell us about the workflow and a person will reply by email. |

### One-pager (`/one-pager/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `onePager.positioning` | [592](src/content/site.ts#L592) | One-pager, one-line positioning | Practical AI automation for small teams, with a person approving every result. |
| `onePager.bookingPending` | [607](src/content/site.ts#L607) | Set PUBLIC_BOOKING_URL | Booking link to come |

### Privacy (`/privacy/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `privacyPage.reviewNote` | [616](src/content/site.ts#L616) | Privacy notice: have this page reviewed before launch, then delete this line | Draft notice, pending review. |

## Testimonials

`testimonials.items` holds three placeholder cards (the third is hidden). No quote on the site is real yet. Before launch, either replace each with a real quote the client has approved, or set `hidden: true` on every card: the section disappears when no card is visible.

## LinkedIn links

Each is set to `"TODO"` in `src/content/site.ts`, which renders the icon disabled. Replace with the full profile URL.

- `brand.linkedin` (company page; footer link)
- `team[0].linkedin` (Advik Kashyap)
- `team[1].linkedin` (Neel Srinivasan)
- `members[0].linkedin` (Raphy)
- `advisors[0].linkedin` (Kanishka Rao)
- `advisors[1].linkedin` (Jonathon Beschen)

## Assets

- `public/logos/carenostics.svg` (or `.png`): Carenostics logo. Until it exists the site shows a text wordmark in a dashed box.
- `public/logos/moberg.svg` (or `.png`): Moberg Analytics logo. Until it exists the site shows a text wordmark in a dashed box.
- `src/assets/team/advik.jpg` (optimized) or `public/team/advik.jpg`: photo of Advik Kashyap. Until it exists the site shows initials and `PHOTO_PENDING`.
- `src/assets/team/neel.jpg` (optimized) or `public/team/neel.jpg`: photo of Neel Srinivasan. Until it exists the site shows initials and `PHOTO_PENDING`.
- `src/assets/team/raphy.jpg` (optimized) or `public/team/raphy.jpg`: photo of Raphy. Until it exists the site shows initials and `PHOTO_PENDING`.
- `src/assets/team/kanishka.jpg` (optimized) or `public/team/kanishka.jpg`: photo of Kanishka Rao. Until it exists the site shows initials and `PHOTO_PENDING`.
- `src/assets/team/beschen.jpg` (optimized) or `public/team/beschen.jpg`: photo of Jonathon Beschen. Until it exists the site shows initials and `PHOTO_PENDING`.
- `public/brand/logo.svg`: the real logo. Until then a dashed "LOGO" square is shown. Swap it in `src/components/Logo.astro` (one file).
- Open Graph image: generated at build by `src/pages/og.png.ts`. To use a designed image instead, delete that file and add `public/og.png` (1200 × 630).

## Environment variables

Set locally in `.env` (copy `.env.example`) and for the deployed site as repository variables (Settings → Secrets and variables → Actions → Variables).

| Variable | Status | What it does |
|---|---|---|
| `PUBLIC_SITE_URL` | not set | The site origin. Defaults to `https://akashyap-1.github.io`. Set it for a custom domain. |
| `PUBLIC_BASE_PATH` | not set | The sub-path. Defaults to `/paidi_website/`. Set to `/` for a custom domain. |
| `PUBLIC_FORM_ENDPOINT` | not set | Formspree-compatible endpoint for the contact form. Unset: the form opens a prefilled email. |
| `PUBLIC_BOOKING_URL` | not set | Cal.com or Calendly link. Unset: the contact page shows `BOOKING_LINK_PENDING`. |
| `PUBLIC_CONTACT_EMAIL` | not set | Address shown on the site and used for email fallbacks. Unset: "Email address to come". |

## Facts to confirm

- **Raphy**: full name (`members[0].name`).
- **Jonathon Beschen**: title (`advisors[1].role`). Ben Franklin Technology Partners appears only as part of his title.
- **Privacy page**: have the notice reviewed, then remove the "Draft notice" line (`privacyPage.reviewNote`).
- **Services copy**: the ten capability descriptions are first drafts written from the brief. They are not marked `TODO`, so read them once.
- **Hero HUD coordinates and "EST. 2026"**: taken from the brief (`hero.meta`).
