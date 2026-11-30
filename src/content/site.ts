/**
 * ALL SITE COPY LIVES IN THIS FILE.
 *
 * Placeholder convention
 * ----------------------
 * Any string that starts with `TODO:` is a placeholder the team still has to write.
 *
 *   "TODO: Text shown on the site until you replace it."
 *   "TODO[note for the team]: Text shown on the site until you replace it."
 *
 * - In `npm run dev`, placeholders get a dashed blue outline and a small TODO tag.
 * - In a production build they render as plain text, without the prefix or the note.
 * - `npm run placeholders` rewrites PLACEHOLDERS.md with everything still open.
 *
 * To finish a placeholder, delete the `TODO:` prefix (and the `[note]`) and write the real copy.
 *
 * Keep this file free of imports that Node cannot resolve on its own: the
 * placeholder report script loads it directly.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  worksWith: string[];
  /** Optional short HUD note drawn with a leader line beside the card (desktop only). */
  hud?: string;
}

export interface ServiceGroup {
  id: string;
  label: string;
  intro: string;
  items: ServiceItem[];
}

export interface ProcessStep {
  id: string;
  /** Short name used on the home timeline and the one-pager. */
  short: string;
  /** Full title used on the Approach page. */
  title: string;
  /** One sentence for the home timeline. */
  summary: string;
  /** Two to three sentences for the Approach page. */
  body: string;
}

export interface EthicsPoint {
  title: string;
  body: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  /** File name inside public/team/ or src/assets/team/, without extension. Optional. */
  photo?: string;
  /** Set to true to keep a card off the site. */
  hidden?: boolean;
}

export interface Person {
  /** File name of the photo, without extension (e.g. "advik" -> advik.jpg). */
  id: string;
  name: string;
  role: string;
  bio?: string;
  /** A full LinkedIn URL, or "TODO" to render the icon disabled. */
  linkedin: string;
}

export interface FaqEntry {
  q: string;
  a: string;
}

export interface FaqGroup {
  id: string;
  label: string;
  items: FaqEntry[];
}

export interface Client {
  name: string;
  /** File name inside public/logos/, without extension (svg or png). */
  logo: string;
  /** Height relative to the other logos. Use above 1 for tall, compact marks. Default 1. */
  scale?: number;
}

// ---------------------------------------------------------------------------
// Brand and navigation
// ---------------------------------------------------------------------------

export const brand = {
  name: 'PAIDI',
  legalName: 'Philadelphia AI Development Initiative',
  city: 'Philadelphia, PA',
  year: 2026,
  /** Shown in the footer and on the contact page. "TODO" renders the link disabled. */
  linkedin: 'TODO',
  /** Used when PUBLIC_CONTACT_EMAIL is not set. */
  emailPending: 'TODO[Set PUBLIC_CONTACT_EMAIL, e.g. hello@yourdomain.com]: Email address to come',
};

export const nav: NavLink[] = [
  { label: 'Services', href: '/services/' },
  { label: 'Approach', href: '/approach/' },
  { label: 'About', href: '/about/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Contact', href: '/contact/' },
];

export const cta = {
  primary: { label: 'Book an intro call', href: '/contact/#book' },
  message: { label: 'Send us a message', href: '/contact/#message' },
  onePager: { label: 'Download our one-pager', href: '/one-pager/' },
};

/** Mono captions under the 3D particle landmarks. */
export const landmarks = {
  cityHall: 'PHL_01 / City Hall',
  liberty: 'PHL_02 / Liberty Place',
  bell: 'PHL_03 / Liberty Bell',
  bridge: 'PHL_04 / Ben Franklin Bridge',
  comcast: 'PHL_05 / Comcast towers',
};

// ---------------------------------------------------------------------------
// Home
// ---------------------------------------------------------------------------

export const hero = {
  meta: ['EST. 2026', '39.9526° N, 75.1652° W'],
  headline: "TODO[Hero headline. The accent phrase below is set in blue wherever it appears in this line.]: Practical AI for small teams.",
  /** Must appear word for word inside `headline`. Leave empty for no accent. */
  headlineAccent: 'small teams.',
  subhead:
    'TODO[One-line subhead under the hero headline]: We study how your team works, build the tool, then stay to watch it in use. Built in Philadelphia.',
  secondaryCta: { label: 'See what we build', href: '/services/' },
  hud: {
    cityHall: 'PHL_01 / CITY HALL',
    libertyPlace: 'PHL_02 / LIBERTY PLACE',
    human: 'HUMAN-IN-THE-LOOP: ALWAYS',
  },
  approvalCard: {
    label: 'DRAFT_READY',
    text: 'Follow-up email drafted · awaiting your approval',
    approve: 'Approve',
    edit: 'Edit',
  },
  scrollHint: 'Scroll to explore',
  skylineDescription:
    'Decorative illustration: the Philadelphia skyline drawn in small blue particles, with City Hall, One and Two Liberty Place and the Comcast towers.',
};

export const clients = {
  label: 'Trusted by',
  /** Shown above the same logos at the bottom of the Approach page's process. */
  approachLabel: 'Teams we have worked with',
  /** Add more clients here. Logos only: no descriptions, links or project details. */
  items: [
    { name: 'Carenostics', logo: 'carenostics' },
    { name: 'Moberg Analytics', logo: 'moberg', scale: 1.35 },
  ] as Client[],
};

export const buildPreview = {
  label: 'What we can build',
  headline: 'TODO[Home, "What we can build" headline]: Small tools for the work that repeats.',
  link: { label: 'See everything we build', href: '/services/' },
};

export const processIntro = {
  label: 'How we work',
  headline: 'TODO[Home, "How we work" headline]: Audit first. Build second. Then we watch it work.',
};

export const process: ProcessStep[] = [
  {
    id: 'intro',
    short: 'Intro call',
    title: 'Intro call',
    summary: 'TODO[Home timeline, step 1, one sentence]: A short call about the work that eats your week.',
    body: 'TODO[Approach page, step 1, two to three sentences]: We start with a conversation about where your team loses time. You leave knowing whether there is something worth building.',
  },
  {
    id: 'audit',
    short: 'Discovery audit',
    title: 'Discovery audit',
    summary: 'TODO[Home timeline, step 2, one sentence]: We talk to the whole team, not just leadership.',
    body: 'TODO[Approach page, step 2, two to three sentences. Key point: we talk to the whole team, not just leadership.]: We talk to the whole team, not just leadership, and watch how the work is done today. The people doing the work know where it breaks.',
  },
  {
    id: 'proposal',
    short: 'Proposal',
    title: 'Proposal and scope',
    summary: 'TODO[Home timeline, step 3, one sentence]: One small, clearly scoped pilot.',
    body: 'TODO[Approach page, step 3, two to three sentences]: You get a written proposal for one small pilot: what it does, what it touches, and what stays in human hands.',
  },
  {
    id: 'build',
    short: 'Build',
    title: 'Build and test',
    summary: 'TODO[Home timeline, step 4, one sentence]: Built inside the tools you already use.',
    body: 'TODO[Approach page, step 4, two to three sentences]: We build the tool inside the software your team already uses and test it with the people who will rely on it.',
  },
  {
    id: 'observe',
    short: 'Observe & support',
    title: 'One-week observation, then ongoing support',
    summary: 'TODO[Home timeline, step 5, one sentence]: We watch it in use for a week, then keep it running.',
    body: 'TODO[Approach page, step 5, two to three sentences]: For the first week we watch the tool in real use and adjust it. After that we stay on to keep it working.',
  },
];

export const ethics = {
  label: 'AI ethics',
  /** Written in the brief; not a placeholder. */
  headline: "You don’t have to worry about AI ethics.",
  because: 'TODO[Home teaser. One sentence that starts with "Because", team to write]: Because we have already decided where a person stays in charge.',
  /** How many of the commitments below the home page shows before linking to the rest. */
  teaserCount: 3,
  teaserLink: { label: 'Read all five commitments', href: '/approach/#ethics' },
  why: 'TODO[Approach page, the WHY paragraph under the ethics headline, team to write]: A short paragraph on why clients can hand this worry to us, to be written by the team.',
  /** Five commitments for the Approach page. Titles also appear on the one-pager. */
  commitments: [
    {
      title: 'TODO[ETHICS_01 title, e.g. a human approves everything]: Commitment one',
      body: 'TODO[ETHICS_01 body, two to three sentences]: What this commitment means in practice, to be written by the team.',
    },
    {
      title: 'TODO[ETHICS_02 title, e.g. your data stays yours]: Commitment two',
      body: 'TODO[ETHICS_02 body, two to three sentences]: What this commitment means in practice, to be written by the team.',
    },
    {
      title: 'TODO[ETHICS_03 title, e.g. we say what the tool cannot do]: Commitment three',
      body: 'TODO[ETHICS_03 body, two to three sentences]: What this commitment means in practice, to be written by the team.',
    },
    {
      title: 'TODO[ETHICS_04 title, e.g. small pilots before anything bigger]: Commitment four',
      body: 'TODO[ETHICS_04 body, two to three sentences]: What this commitment means in practice, to be written by the team.',
    },
    {
      title: 'TODO[ETHICS_05 title, e.g. everyone affected gets a say]: Commitment five',
      body: 'TODO[ETHICS_05 body, two to three sentences]: What this commitment means in practice, to be written by the team.',
    },
  ] as EthicsPoint[],
};

export const testimonials = {
  label: 'What clients say',
  headline: 'TODO[Home, testimonials headline]: In their words.',
  /**
   * Never invent a quote. Every card is hidden until real, approved quotes
   * arrive: fill one in and delete its `hidden: true` line to show it. The whole
   * section stays off the site while no card is visible.
   */
  items: [
    {
      quote: 'TODO[Real client quote, used with permission]: Client quote to come.',
      name: 'TODO[Client name]: Client name',
      role: 'TODO[Client title and company]: Title, Company',
      hidden: true,
    },
    {
      quote: 'TODO[Real client quote, used with permission]: Client quote to come.',
      name: 'TODO[Client name]: Client name',
      role: 'TODO[Client title and company]: Title, Company',
      hidden: true,
    },
    {
      quote: 'TODO[Real client quote, used with permission]: Client quote to come.',
      name: 'TODO[Client name]: Client name',
      role: 'TODO[Client title and company]: Title, Company',
      hidden: true,
    },
  ] as Testimonial[],
};

export const ctaBand = {
  headline: 'TODO[Closing call-to-action headline, used on every page]: Have a workflow that eats your week?',
};

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------

export const servicesPage = {
  headline: 'TODO[Services page headline]: What we can build.',
  headlineAccent: 'build.',
  subhead:
    'TODO[Services page subhead]: Each of these is a small tool that fits into software your team already uses. A person approves whatever it produces.',
  worksWithLabel: 'Works with',
  worksWith: ['Google Workspace', 'Microsoft 365', 'Slack', 'Zoom', 'HubSpot', 'Zapier', 'Notion'],
  callout: {
    text: "Don’t see your workflow?",
    link: { label: 'Tell us about it', href: '/contact/#message' },
  },
};

/** First-draft copy. These describe general capabilities, never client work. */
export const services: ServiceGroup[] = [
  {
    id: 'communication',
    label: 'Communication',
    intro: 'TODO[Services, intro line for the Communication group]: Email that is drafted for you and sent by you.',
    items: [
      {
        id: 'follow-ups',
        title: 'Follow-up emails in your voice',
        description:
          'After every meeting, a follow-up is drafted from the notes in the way you write. It learns from your edits, and you hit send.',
        worksWith: ['Gmail', 'Outlook', 'Zoom', 'Google Meet'],
        hud: 'YOU HIT SEND',
      },
      {
        id: 'inbox',
        title: 'Inbox triage and reply drafting',
        description:
          'Incoming mail is sorted by what needs you and what does not, with a draft reply waiting on the messages that do. Nothing goes out until you approve it.',
        worksWith: ['Gmail', 'Outlook', 'Slack'],
      },
    ],
  },
  {
    id: 'meetings',
    label: 'Meetings and knowledge',
    intro: 'TODO[Services, intro line for the Meetings and knowledge group]: What was said in the room, logged where your team will find it.',
    items: [
      {
        id: 'notes-to-crm',
        title: 'Meeting notes → CRM or spreadsheet',
        description:
          'Action items, decisions and customer feedback are pulled from each call and logged where your team already keeps them. Nobody retypes notes.',
        worksWith: ['Zoom', 'Google Meet', 'HubSpot', 'Google Sheets'],
        hud: 'NOTHING RETYPED',
      },
      {
        id: 'feedback-logs',
        title: 'Customer feedback logs',
        description:
          'Issues and requests raised on calls are pulled from the transcripts into one sheet, tagged by customer and theme, so patterns show up early.',
        worksWith: ['Zoom', 'Google Sheets', 'Notion'],
      },
    ],
  },
  {
    id: 'documents',
    label: 'Documents',
    intro: 'TODO[Services, intro line for the Documents group]: First passes on the documents your team reads and writes every week.',
    items: [
      {
        id: 'doc-review',
        title: 'Contract and document review',
        description:
          'Documents are checked against your own standards. Flags and suggested redlines go to a person, who accepts or rejects each one.',
        worksWith: ['Microsoft Word', 'Google Docs'],
        hud: 'A PERSON DECIDES',
      },
      {
        id: 'report-drafting',
        title: 'Report and update drafting',
        description:
          'Investor updates, all-hands prep and weekly summaries are drafted from the numbers and notes you already have. You edit and send.',
        worksWith: ['Google Docs', 'Slack', 'Notion'],
      },
    ],
  },
  {
    id: 'growth',
    label: 'Growth and operations',
    intro: 'TODO[Services, intro line for the Growth and operations group]: The recurring chores around running and growing the team.',
    items: [
      {
        id: 'marketing-drafts',
        title: 'Marketing post drafts',
        description:
          'LinkedIn and newsletter drafts are written from what your team shipped or said that week, then queued for your approval.',
        worksWith: ['LinkedIn', 'Google Docs', 'Slack'],
        hud: 'QUEUED, NOT POSTED',
      },
      {
        id: 'hiring-screen',
        title: 'Hiring screen assistant',
        description:
          'Each résumé gets a first-pass summary against the rubric you set. Your team still makes every decision; the reading goes faster.',
        worksWith: ['Google Drive', 'Google Sheets', 'Notion'],
      },
      {
        id: 'daily-todo',
        title: 'Daily to-do assistant',
        description:
          'Your calendar, inbox and notes are turned into a short list each morning: what is due, who is waiting, and what can slide.',
        worksWith: ['Google Calendar', 'Gmail', 'Slack'],
      },
      {
        id: 'research',
        title: 'Research and monitoring',
        description:
          'News or literature in your field is tracked against the topics you choose and delivered as a digest, with every source linked.',
        worksWith: ['Slack', 'Email', 'Notion'],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Approach
// ---------------------------------------------------------------------------

export const approachPage = {
  headline: 'TODO[Approach page headline]: We learn the work before we touch it.',
  headlineAccent: 'before we touch it.',
  subhead: 'TODO[Approach page subhead]: Five steps, the same every time, and a person in charge at each one.',
  processLabel: 'The process',
  processHeadline: 'TODO[Approach page, process section headline]: Five steps from first call to a tool in daily use.',
};

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------

export const aboutPage = {
  headline: 'TODO[About page headline]: A small team that builds small tools.',
  headlineAccent: 'small tools.',
  intro:
    'TODO[About page, short paragraph about the company]: PAIDI is a Philadelphia firm that builds practical AI automation for startups, professional firms and nonprofits. We keep projects small and keep a person in charge of every result.',
  teamLabel: 'The team',
  teamHeadline: 'TODO[About page, team section headline]: The people you will work with.',
  membersLabel: 'Other members',
  advisorsLabel: 'Advisors',
};

export const team: Person[] = [
  {
    id: 'advik',
    name: 'Advik Kashyap',
    role: 'Co-founder & CEO',
    linkedin: 'https://www.linkedin.com/in/advik-kashyap-74585b319/',
  },
  {
    id: 'neel',
    name: 'Neel Srinivasan',
    role: 'Co-founder & CTO',
    linkedin: 'https://www.linkedin.com/in/neel-srinivasan-967ab3370/',
  },
];

export const members: Person[] = [
  {
    id: 'raphy',
    name: 'Raphael Muthu',
    role: 'Growth & Product Associate',
    linkedin: 'https://www.linkedin.com/in/raphael-muthu-9293a2452/',
  },
];

export const advisors: Person[] = [
  {
    id: 'kanishka',
    name: 'Kanishka Rao',
    role: 'CEO, Carenostics',
    linkedin: 'https://www.linkedin.com/in/kanishkarao/',
  },
  {
    id: 'beschen',
    name: 'Jonathon Beschen',
    role: 'Managing Director, Ben Franklin Technology Partners',
    linkedin: 'https://www.linkedin.com/in/jonathonbeschen/',
  },
];

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------

export const faqPage = {
  headline: 'TODO[FAQ page headline]: Questions teams ask us first.',
  headlineAccent: 'ask us first.',
  closing: {
    headline: 'Still have questions?',
  },
};

const answer = (about: string) => `TODO[FAQ answer: ${about}]: Answer to come.`;

export const faq: FaqGroup[] = [
  {
    id: 'working-with-us',
    label: 'Working with us',
    items: [
      { q: 'What exactly does PAIDI build?', a: answer('what PAIDI builds') },
      { q: 'What kinds of teams do you work with?', a: answer('which teams we work with') },
      { q: 'How does a project start?', a: answer('how a project starts') },
      { q: 'How long does a typical project take?', a: answer('typical project length') },
    ],
  },
  {
    id: 'data-and-safety',
    label: 'Data and safety',
    items: [
      { q: 'Do you need access to our data?', a: answer('data access') },
      { q: 'Can the AI send or delete anything without us?', a: answer('human approval of every action') },
      { q: 'Will you sign an NDA?', a: answer('NDAs') },
      { q: 'Where does our data go?', a: answer('where data is stored and processed') },
    ],
  },
  {
    id: 'cost',
    label: 'Cost',
    items: [
      {
        q: 'How much does a project cost?',
        a: 'TODO[FAQ answer about cost. Do not publish a price here.]: Answer to come.',
      },
    ],
  },
  {
    id: 'after-launch',
    label: 'After launch',
    items: [
      { q: 'Who maintains the tool after it is built?', a: answer('maintenance') },
      { q: 'What happens if something breaks?', a: answer('support when something breaks') },
      { q: 'Who owns what you build?', a: answer('ownership') },
    ],
  },
];

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------

export const contactPage = {
  headline: 'TODO[Contact page headline]: Tell us what eats your week.',
  headlineAccent: 'eats your week.',
  book: {
    label: 'Option_01',
    headline: 'Book an intro call',
    line: 'TODO[Contact page, one line under "Book an intro call"]: A short call, no preparation needed.',
    showTimes: 'Show available times',
    openNewTab: 'Open in a new tab',
    pendingLabel: 'BOOKING_LINK_PENDING',
    pendingText: 'Online booking is being set up. Until then, email us and we will find a time.',
    pendingCta: 'Email us to book',
  },
  message: {
    label: 'Option_02',
    headline: 'Send a message',
    line: 'TODO[Contact page, one line under "Send a message"]: Tell us about the workflow and a person will reply by email.',
  },
  form: {
    name: 'Name',
    email: 'Email',
    company: 'Company',
    teamSize: 'Team size',
    teamSizeOptions: ['1–10', '11–30', '31–60', '60+'],
    teamSizePrompt: 'Select a range',
    workflow: 'What workflow takes up too much of your week?',
    heardFrom: 'How did you hear about us',
    optional: 'optional',
    submit: 'Send message',
    sending: 'Sending',
    successLabel: 'MESSAGE_SENT',
    successText: 'Thanks. Your message is with the team, and a person will reply by email.',
    errorText: 'The message could not be sent from this page.',
    errorCta: 'Send it by email instead',
    devNotice: 'PUBLIC_FORM_ENDPOINT is not set. In production this form opens a prefilled email instead.',
    noScript: 'With JavaScript off, this form opens your email app with the message filled in.',
    mailtoNote: 'Your email app should now be open with the message ready to send.',
    honeypot: 'Leave this field empty',
    errors: {
      required: 'This field is required.',
      email: 'Enter a valid email address, like name@company.com.',
      select: 'Choose a team size.',
    },
  },
  locationLabel: 'Location',
  emailLabel: 'Email',
  /** The first three steps of the process, shown beside the form. */
  nextLabel: 'What happens next',
  nextCount: 3,
};

// ---------------------------------------------------------------------------
// One-pager
// ---------------------------------------------------------------------------

export const onePager = {
  positioning:
    'TODO[One-pager, one-line positioning]: Practical AI automation for small teams, with a person approving every result.',
  /** Ids of the six capabilities shown. They keep their BUILD_ numbers from the Services page. */
  capabilities: ['follow-ups', 'inbox', 'notes-to-crm', 'feedback-logs', 'doc-review', 'report-drafting'],
  headings: {
    build: 'What we can build',
    process: 'How we work',
    ethics: 'AI ethics commitments',
    clients: 'Trusted by',
    team: 'Team',
    contact: 'Contact',
  },
  title: 'one-pager',
  labels: { book: 'Book a call', email: 'Email', web: 'Web', advisors: 'Advisors' },
  download: 'Download PDF',
  print: 'Print',
  bookingPending: 'TODO[Set PUBLIC_BOOKING_URL]: Booking link to come',
};

// ---------------------------------------------------------------------------
// Privacy and 404
// ---------------------------------------------------------------------------

export const privacyPage = {
  headline: 'Privacy',
  reviewNote: 'TODO[Privacy notice: have this page reviewed before launch, then delete this line]: Draft notice, pending review.',
  updated: 'Last updated: November 2026',
  sections: [
    {
      title: 'No cookies, no analytics',
      body: 'This website does not set cookies and does not run analytics or tracking scripts. Fonts and scripts are served from this site, not from third parties.',
    },
    {
      title: 'What the contact form collects',
      body: 'If you send a message, the details you type into the form (name, email, company, team size and your message) are delivered to the PAIDI team inbox so we can reply. We do not use them for anything else and we do not sell or share them.',
    },
    {
      title: 'Booking a call',
      body: 'Call scheduling is handled by a third-party scheduling service. It loads only after you choose to see available times, and its own privacy policy applies to what you enter there.',
    },
    {
      title: 'Requests',
      body: 'To ask what we hold about you, or to have it deleted, email us and a person will handle it.',
    },
  ],
};

export const notFound = {
  code: '404 // PAGE_NOT_FOUND',
  text: 'This page is not on the map.',
  link: { label: 'Back to home', href: '/' },
};

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

export const footer = {
  columns: [
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about/' },
        { label: 'Approach', href: '/approach/' },
        { label: 'FAQ', href: '/faq/' },
      ],
    },
    {
      title: 'Services',
      links: [{ label: 'What we can build', href: '/services/' }],
    },
    {
      title: 'Contact',
      links: [
        { label: 'Book a call', href: '/contact/#book' },
        { label: 'Email', href: 'EMAIL' },
        { label: 'LinkedIn', href: 'LINKEDIN' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'One-pager (PDF)', href: '/one-pager/' },
        { label: 'Privacy', href: '/privacy/' },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// SEO
// ---------------------------------------------------------------------------

export const seo = {
  /** One line used on the shared Open Graph image. */
  tagline: 'TODO[Tagline for the shared social preview image]: Practical AI for small teams.',
  titleSuffix: 'PAIDI',
  pages: {
    home: {
      title: 'PAIDI | Practical AI automation for small teams',
      description:
        'PAIDI builds small, practical AI automation tools for startups, professional firms and nonprofits. A person approves everything. Based in Philadelphia.',
    },
    services: {
      title: 'What we can build | PAIDI',
      description:
        'Follow-up emails in your voice, meeting notes logged to your CRM, document review and more. Small AI tools that fit the software your team already uses.',
    },
    approach: {
      title: 'How we work and AI ethics | PAIDI',
      description:
        'Intro call, discovery audit, proposal, build, and a week of observation. How PAIDI runs a project and keeps a person in charge of every result.',
    },
    about: {
      title: 'About the team | PAIDI',
      description: 'The people behind PAIDI, a Philadelphia firm building practical AI automation for small teams.',
    },
    faq: {
      title: 'FAQ | PAIDI',
      description: 'Common questions about working with PAIDI: how projects start, data and safety, and what happens after launch.',
    },
    contact: {
      title: 'Contact and intro calls | PAIDI',
      description: 'Book an intro call with PAIDI or send a message about the workflow that takes up too much of your week.',
    },
    onePager: {
      title: 'One-pager | PAIDI',
      description: 'A printable one-page summary of what PAIDI builds, how we work and how to reach us.',
    },
    privacy: {
      title: 'Privacy | PAIDI',
      description: 'PAIDI uses no cookies and no analytics. How contact form data is handled.',
    },
    notFound: {
      title: 'Page not found | PAIDI',
      description: 'This page does not exist.',
    },
  },
};
