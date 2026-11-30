# Placeholders

Everything the team still needs to supply before launch. This file is generated: run `npm run placeholders` to refresh it after editing.

- **70** copy placeholders in `src/content/site.ts`
- **1** LinkedIn links
- **1** missing asset files
- **5** environment variables not set

How placeholders work: a string in `src/content/site.ts` that starts with `TODO:` (or `TODO[note]:`) is a placeholder. In `npm run dev` it is outlined with a dashed line and a TODO tag. In a production build the text after the prefix is shown as-is. To finish one, replace the whole string with the real copy.

## Copy, by page

### Site-wide

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `brand.emailPending` | [110](src/content/site.ts#L110) | Set PUBLIC_CONTACT_EMAIL, e.g. hello@yourdomain.com | Email address to come |
| `ctaBand.headline` | [289](src/content/site.ts#L289) | Closing call-to-action headline, used on every page | Have a workflow that eats your week? |
| `seo.tagline` | [692](src/content/site.ts#L692) | Tagline for the shared social preview image | Practical AI for small teams. |

### Home (`/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `buildPreview.headline` | [177](src/content/site.ts#L177) | Home, "What we can build" headline | Small tools for the work that repeats. |
| `hero.headline` | [142](src/content/site.ts#L142) | Hero headline. The accent phrase below is set in blue wherever it appears in this line. | Practical AI for small teams. |
| `hero.subhead` | [146](src/content/site.ts#L146) | One-line subhead under the hero headline | We study how your team works, build the tool, then stay to watch it in use. Built in Philadelphia. |
| `processIntro.headline` | [183](src/content/site.ts#L183) | Home, "How we work" headline | Audit first. Build second. Then we watch it work. |
| `testimonials.headline` | [260](src/content/site.ts#L260) | Home, testimonials headline | In their words. |
| `testimonials.items[0].quote` | [268](src/content/site.ts#L268) | Real client quote, used with permission | Client quote to come. |
| `testimonials.items[0].name` | [269](src/content/site.ts#L269) | Client name | Client name |
| `testimonials.items[0].role` | [270](src/content/site.ts#L270) | Client title and company | Title, Company |
| `testimonials.items[1].quote` | [274](src/content/site.ts#L274) | Real client quote, used with permission | Client quote to come. |
| `testimonials.items[1].name` | [275](src/content/site.ts#L275) | Client name | Client name |
| `testimonials.items[1].role` | [276](src/content/site.ts#L276) | Client title and company | Title, Company |
| `testimonials.items[2].quote` | [280](src/content/site.ts#L280) | Real client quote, used with permission | Client quote to come. |
| `testimonials.items[2].name` | [281](src/content/site.ts#L281) | Client name | Client name |
| `testimonials.items[2].role` | [282](src/content/site.ts#L282) | Client title and company | Title, Company |

### Home (`/`) and Approach (`/approach/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `ethics.because` | [228](src/content/site.ts#L228) | Home teaser. One sentence that starts with "Because", team to write | Because we have already decided where a person stays in charge. |
| `ethics.why` | [232](src/content/site.ts#L232) | Approach page, the WHY paragraph under the ethics headline, team to write | A short paragraph on why clients can hand this worry to us, to be written by the team. |
| `ethics.commitments[0].title` | [236](src/content/site.ts#L236) | ETHICS_01 title, e.g. a human approves everything | Commitment one |
| `ethics.commitments[0].body` | [237](src/content/site.ts#L237) | ETHICS_01 body, two to three sentences | What this commitment means in practice, to be written by the team. |
| `ethics.commitments[1].title` | [240](src/content/site.ts#L240) | ETHICS_02 title, e.g. your data stays yours | Commitment two |
| `ethics.commitments[1].body` | [241](src/content/site.ts#L241) | ETHICS_02 body, two to three sentences | What this commitment means in practice, to be written by the team. |
| `ethics.commitments[2].title` | [244](src/content/site.ts#L244) | ETHICS_03 title, e.g. we say what the tool cannot do | Commitment three |
| `ethics.commitments[2].body` | [245](src/content/site.ts#L245) | ETHICS_03 body, two to three sentences | What this commitment means in practice, to be written by the team. |
| `ethics.commitments[3].title` | [248](src/content/site.ts#L248) | ETHICS_04 title, e.g. small pilots before anything bigger | Commitment four |
| `ethics.commitments[3].body` | [249](src/content/site.ts#L249) | ETHICS_04 body, two to three sentences | What this commitment means in practice, to be written by the team. |
| `ethics.commitments[4].title` | [252](src/content/site.ts#L252) | ETHICS_05 title, e.g. everyone affected gets a say | Commitment five |
| `ethics.commitments[4].body` | [253](src/content/site.ts#L253) | ETHICS_05 body, two to three sentences | What this commitment means in practice, to be written by the team. |
| `process[0].summary` | [191](src/content/site.ts#L191) | Home timeline, step 1, one sentence | A short call about the work that eats your week. |
| `process[0].body` | [192](src/content/site.ts#L192) | Approach page, step 1, two to three sentences | We start with a conversation about where your team loses time. You leave knowing whether there is something worth building. |
| `process[1].summary` | [198](src/content/site.ts#L198) | Home timeline, step 2, one sentence | We talk to the whole team, not just leadership. |
| `process[1].body` | [199](src/content/site.ts#L199) | Approach page, step 2, two to three sentences. Key point: we talk to the whole team, not just leadership. | We talk to the whole team, not just leadership, and watch how the work is done today. The people doing the work know where it breaks. |
| `process[2].summary` | [205](src/content/site.ts#L205) | Home timeline, step 3, one sentence | One small, clearly scoped pilot. |
| `process[2].body` | [206](src/content/site.ts#L206) | Approach page, step 3, two to three sentences | You get a written proposal for one small pilot: what it does, what it touches, and what stays in human hands. |
| `process[3].summary` | [212](src/content/site.ts#L212) | Home timeline, step 4, one sentence | Built inside the tools you already use. |
| `process[3].body` | [213](src/content/site.ts#L213) | Approach page, step 4, two to three sentences | We build the tool inside the software your team already uses and test it with the people who will rely on it. |
| `process[4].summary` | [219](src/content/site.ts#L219) | Home timeline, step 5, one sentence | We watch it in use for a week, then keep it running. |
| `process[4].body` | [220](src/content/site.ts#L220) | Approach page, step 5, two to three sentences | For the first week we watch the tool in real use and adjust it. After that we stay on to keep it working. |

### Services (`/services/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `services[0].intro` | [314](src/content/site.ts#L314) | Services, intro line for the Communication group | Email that is drafted for you and sent by you. |
| `services[1].intro` | [336](src/content/site.ts#L336) | Services, intro line for the Meetings and knowledge group | What was said in the room, logged where your team will find it. |
| `services[2].intro` | [358](src/content/site.ts#L358) | Services, intro line for the Documents group | First passes on the documents your team reads and writes every week. |
| `services[3].intro` | [380](src/content/site.ts#L380) | Services, intro line for the Growth and operations group | The recurring chores around running and growing the team. |
| `servicesPage.headline` | [297](src/content/site.ts#L297) | Services page headline | What we can build. |
| `servicesPage.subhead` | [300](src/content/site.ts#L300) | Services page subhead | Each of these is a small tool that fits into software your team already uses. A person approves whatever it produces. |

### Approach (`/approach/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `approachPage.headline` | [420](src/content/site.ts#L420) | Approach page headline | We learn the work before we touch it. |
| `approachPage.subhead` | [422](src/content/site.ts#L422) | Approach page subhead | Five steps, the same every time, and a person in charge at each one. |
| `approachPage.processHeadline` | [424](src/content/site.ts#L424) | Approach page, process section headline | Five steps from first call to a tool in daily use. |

### About (`/about/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `aboutPage.headline` | [432](src/content/site.ts#L432) | About page headline | A small team that builds small tools. |
| `aboutPage.intro` | [435](src/content/site.ts#L435) | About page, short paragraph about the company | PAIDI is a Philadelphia firm that builds practical AI automation for startups, professional firms and nonprofits. We keep projects small and keep a person in charge of every result. |
| `aboutPage.teamHeadline` | [437](src/content/site.ts#L437) | About page, team section headline | The people you will work with. |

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
| `faq[2].items[0].a` | [522](src/content/site.ts#L522) | FAQ answer about cost. Do not publish a price here. | Answer to come. |
| `faq[3].items[0].a` |  | FAQ answer: maintenance | Answer to come. |
| `faq[3].items[1].a` |  | FAQ answer: support when something breaks | Answer to come. |
| `faq[3].items[2].a` |  | FAQ answer: ownership | Answer to come. |
| `faqPage.headline` | [486](src/content/site.ts#L486) | FAQ page headline | Questions teams ask us first. |

### Contact (`/contact/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `contactPage.headline` | [542](src/content/site.ts#L542) | Contact page headline | Tell us what eats your week. |
| `contactPage.book.line` | [547](src/content/site.ts#L547) | Contact page, one line under "Book an intro call" | A short call, no preparation needed. |
| `contactPage.message.line` | [557](src/content/site.ts#L557) | Contact page, one line under "Send a message" | Tell us about the workflow and a person will reply by email. |

### One-pager (`/one-pager/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `onePager.positioning` | [598](src/content/site.ts#L598) | One-pager, one-line positioning | Practical AI automation for small teams, with a person approving every result. |
| `onePager.bookingPending` | [613](src/content/site.ts#L613) | Set PUBLIC_BOOKING_URL | Booking link to come |

### Privacy (`/privacy/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `privacyPage.reviewNote` | [622](src/content/site.ts#L622) | Privacy notice: have this page reviewed before launch, then delete this line | Draft notice, pending review. |

## Testimonials

`testimonials.items` holds three placeholder cards, all hidden, so the testimonials section is off the site. When a client approves a quote, fill in a card and delete its `hidden: true` line; the section comes back as soon as one card is visible.

## LinkedIn links

Each is set to `"TODO"` in `src/content/site.ts`, which renders the icon disabled. Replace with the full profile URL.

- `brand.linkedin` (company page; footer link)

## Assets

- Optional: a photo of Raphael Muthu (`src/assets/team/<id>.jpg`). Other members are shown as text until one is added.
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

- **Ben Franklin Technology Partners** appears only as part of an advisor title, never as a partner or client.
- **Privacy page**: have the notice reviewed, then remove the "Draft notice" line (`privacyPage.reviewNote`).
- **Services copy**: the ten capability descriptions are first drafts written from the brief. They are not marked `TODO`, so read them once.
- **Hero HUD coordinates and "EST. 2026"**: taken from the brief (`hero.meta`).
