# Placeholders

Everything the team still needs to supply before launch. This file is generated: run `npm run placeholders` to refresh it after editing.

- **81** copy placeholders in `src/content/site.ts`
- **6** LinkedIn links
- **8** missing asset files
- **5** environment variables not set

How placeholders work: a string in `src/content/site.ts` that starts with `TODO:` (or `TODO[note]:`) is a placeholder. In `npm run dev` it is outlined with a dashed line and a TODO tag. In a production build the text after the prefix is shown as-is. To finish one, replace the whole string with the real copy.

## Copy, by page

### Site-wide

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `brand.emailPending` | [108](src/content/site.ts#L108) | Set PUBLIC_CONTACT_EMAIL, e.g. hello@yourdomain.com | Email address to come |
| `ctaBand.headline` | [283](src/content/site.ts#L283) | Closing call-to-action headline, used on every page | Have a workflow that eats your week? |
| `seo.tagline` | [688](src/content/site.ts#L688) | Tagline for the shared social preview image | Practical AI for small teams. |

### Home (`/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `buildPreview.headline` | [164](src/content/site.ts#L164) | Home, "What we can build" headline | Small tools for the work that repeats. |
| `hero.headline` | [131](src/content/site.ts#L131) | Hero headline. The accent phrase below is set in blue wherever it appears in this line. | Practical AI for small teams. |
| `hero.subhead` | [135](src/content/site.ts#L135) | One-line subhead under the hero headline | We study how your team works, build the tool, then stay to watch it in use. Built in Philadelphia. |
| `processIntro.headline` | [170](src/content/site.ts#L170) | Home, "How we work" headline | Audit first. Build second. Then we watch it work. |
| `testimonials.headline` | [260](src/content/site.ts#L260) | Home, testimonials headline | In their words. |
| `testimonials.items[0].quote` | [264](src/content/site.ts#L264) | Real client quote, used with permission | Client quote to come. |
| `testimonials.items[0].name` | [265](src/content/site.ts#L265) | Client name | Client name |
| `testimonials.items[0].role` | [266](src/content/site.ts#L266) | Client title and company | Title, Company |
| `testimonials.items[1].quote` | [269](src/content/site.ts#L269) | Real client quote, used with permission | Client quote to come. |
| `testimonials.items[1].name` | [270](src/content/site.ts#L270) | Client name | Client name |
| `testimonials.items[1].role` | [271](src/content/site.ts#L271) | Client title and company | Title, Company |
| `testimonials.items[2].quote` | [274](src/content/site.ts#L274) | Real client quote, used with permission | Client quote to come. |
| `testimonials.items[2].name` | [275](src/content/site.ts#L275) | Client name | Client name |
| `testimonials.items[2].role` | [276](src/content/site.ts#L276) | Client title and company | Title, Company |

### Home (`/`) and Approach (`/approach/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `ethics.because` | [215](src/content/site.ts#L215) | Home teaser. One sentence that starts with "Because", team to write | Because we have already decided where a person stays in charge. |
| `ethics.teaser[0].title` | [219](src/content/site.ts#L219) | Home teaser, point _01 title | First commitment |
| `ethics.teaser[0].body` | [220](src/content/site.ts#L220) | Home teaser, point _01, one sentence | One sentence on this commitment, to be written by the team. |
| `ethics.teaser[1].title` | [223](src/content/site.ts#L223) | Home teaser, point _02 title | Second commitment |
| `ethics.teaser[1].body` | [224](src/content/site.ts#L224) | Home teaser, point _02, one sentence | One sentence on this commitment, to be written by the team. |
| `ethics.teaser[2].title` | [227](src/content/site.ts#L227) | Home teaser, point _03 title | Third commitment |
| `ethics.teaser[2].body` | [228](src/content/site.ts#L228) | Home teaser, point _03, one sentence | One sentence on this commitment, to be written by the team. |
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
| `process[0].summary` | [178](src/content/site.ts#L178) | Home timeline, step 1, one sentence | A short call about the work that eats your week. |
| `process[0].body` | [179](src/content/site.ts#L179) | Approach page, step 1, two to three sentences | We start with a conversation about where your team loses time. You leave knowing whether there is something worth building. |
| `process[1].summary` | [185](src/content/site.ts#L185) | Home timeline, step 2, one sentence | We talk to the whole team, not just leadership. |
| `process[1].body` | [186](src/content/site.ts#L186) | Approach page, step 2, two to three sentences. Key point: we talk to the whole team, not just leadership. | We talk to the whole team, not just leadership, and watch how the work is done today. The people doing the work know where it breaks. |
| `process[2].summary` | [192](src/content/site.ts#L192) | Home timeline, step 3, one sentence | One small, clearly scoped pilot. |
| `process[2].body` | [193](src/content/site.ts#L193) | Approach page, step 3, two to three sentences | You get a written proposal for one small pilot: what it does, what it touches, and what stays in human hands. |
| `process[3].summary` | [199](src/content/site.ts#L199) | Home timeline, step 4, one sentence | Built inside the tools you already use. |
| `process[3].body` | [200](src/content/site.ts#L200) | Approach page, step 4, two to three sentences | We build the tool inside the software your team already uses and test it with the people who will rely on it. |
| `process[4].summary` | [206](src/content/site.ts#L206) | Home timeline, step 5, one sentence | We watch it in use for a week, then keep it running. |
| `process[4].body` | [207](src/content/site.ts#L207) | Approach page, step 5, two to three sentences | For the first week we watch the tool in real use and adjust it. After that we stay on to keep it working. |

### Services (`/services/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `services[0].intro` | [308](src/content/site.ts#L308) | Services, intro line for the Communication group | Email that is drafted for you and sent by you. |
| `services[1].intro` | [330](src/content/site.ts#L330) | Services, intro line for the Meetings and knowledge group | What was said in the room, logged where your team will find it. |
| `services[2].intro` | [351](src/content/site.ts#L351) | Services, intro line for the Documents group | First passes on the documents your team reads and writes every week. |
| `services[3].intro` | [373](src/content/site.ts#L373) | Services, intro line for the Growth and operations group | The recurring chores around running and growing the team. |
| `servicesPage.headline` | [291](src/content/site.ts#L291) | Services page headline | What we can build. |
| `servicesPage.subhead` | [294](src/content/site.ts#L294) | Services page subhead | Each of these is a small tool that fits into software your team already uses. A person approves whatever it produces. |

### Approach (`/approach/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `approachPage.headline` | [413](src/content/site.ts#L413) | Approach page headline | We learn the work before we touch it. |
| `approachPage.subhead` | [415](src/content/site.ts#L415) | Approach page subhead | Five steps, the same every time, and a person in charge at each one. |
| `approachPage.processHeadline` | [417](src/content/site.ts#L417) | Approach page, process section headline | Five steps from first call to a tool in daily use. |

### About (`/about/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `aboutPage.headline` | [425](src/content/site.ts#L425) | About page headline | A small team that builds small tools. |
| `aboutPage.intro` | [428](src/content/site.ts#L428) | About page, short paragraph about the company | PAIDI is a Philadelphia firm that builds practical AI automation for startups, professional firms and nonprofits. We keep projects small and keep a person in charge of every result. |
| `aboutPage.teamHeadline` | [430](src/content/site.ts#L430) | About page, team section headline | The people you will work with. |
| `aboutPage.advisorsHeadline` | [433](src/content/site.ts#L433) | About page, advisors section headline | Advice we lean on. |
| `advisors[1].role` | [472](src/content/site.ts#L472) | Add Jonathon's title in front, in the form 'Title, Ben Franklin Technology Partners' | Ben Franklin Technology Partners |
| `members[0].name` | [456](src/content/site.ts#L456) | Confirm full name | Raphy |
| `team[0].bio` | [441](src/content/site.ts#L441) | One-line bio for Advik | One-line bio to come. |
| `team[1].bio` | [448](src/content/site.ts#L448) | One-line bio for Neel | One-line bio to come. |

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
| `faq[2].items[0].a` |  | FAQ answer: maintenance | Answer to come. |
| `faq[2].items[1].a` |  | FAQ answer: support when something breaks | Answer to come. |
| `faq[2].items[2].a` |  | FAQ answer: ownership | Answer to come. |
| `faq[3].items[0].a` | [527](src/content/site.ts#L527) | FAQ answer about cost. Do not publish a price here. | Answer to come. |
| `faqPage.headline` | [482](src/content/site.ts#L482) | FAQ page headline | Questions teams ask us first. |

### Contact (`/contact/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `contactPage.headline` | [538](src/content/site.ts#L538) | Contact page headline | Tell us what eats your week. |
| `contactPage.book.line` | [543](src/content/site.ts#L543) | Contact page, one line under "Book an intro call" | A short call, no preparation needed. |
| `contactPage.message.line` | [553](src/content/site.ts#L553) | Contact page, one line under "Send a message" | Tell us about the workflow and a person will reply by email. |

### One-pager (`/one-pager/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `onePager.positioning` | [591](src/content/site.ts#L591) | One-pager, one-line positioning | Practical AI automation for small teams, with a person approving every result. |
| `onePager.bookingPending` | [606](src/content/site.ts#L606) | Set PUBLIC_BOOKING_URL | Booking link to come |

### Privacy (`/privacy/`)

| Where in `site.ts` | Line | What to write | Shown on the site until then |
|---|---|---|---|
| `privacyPage.reviewNote` | [615](src/content/site.ts#L615) | Privacy notice: have this page reviewed before launch, then delete this line | Draft notice, pending review. |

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
