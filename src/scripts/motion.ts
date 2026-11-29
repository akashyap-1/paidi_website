import { scramble } from './scramble.ts';

declare global {
  interface Window {
    __motion?: boolean;
  }
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initHeader(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  let ticking = false;
  const update = () => {
    header.toggleAttribute('data-scrolled', window.scrollY > 40);
    ticking = false;
  };
  update();
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
}

function initReveals(): void {
  // Children of a stagger group enter 60ms apart.
  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
    Array.from(group.children).forEach((child, index) => {
      (child as HTMLElement).style.setProperty('--i', String(index));
    });
  });

  const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-clip], [data-seq]');
  const scrambles = document.querySelectorAll<HTMLElement>('[data-scramble]');
  const flashes = document.querySelectorAll<HTMLElement>('[data-flash]');

  if (reducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  // A fully clipped headline has no visible area to observe, so clip targets
  // are released when their parent comes into view instead.
  const clipParents = new Map<Element, HTMLElement[]>();
  const clipObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        clipParents.get(entry.target)?.forEach((el) => el.classList.add('is-in'));
        clipObserver.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -14% 0px', threshold: 0 },
  );

  targets.forEach((el) => {
    const parent = el.parentElement;
    if (el.hasAttribute('data-clip') && parent) {
      const group = clipParents.get(parent) ?? [];
      group.push(el);
      clipParents.set(parent, group);
      clipObserver.observe(parent);
    } else {
      revealObserver.observe(el);
    }
  });

  const scrambleObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        scramble(entry.target as HTMLElement);
        scrambleObserver.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.6 },
  );
  scrambles.forEach((el) => scrambleObserver.observe(el));

  const flashObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('is-flashing');
        window.setTimeout(() => el.classList.remove('is-flashing'), 320);
        flashObserver.unobserve(el);
      }
    },
    { threshold: 0.25 },
  );
  flashes.forEach((el) => flashObserver.observe(el));
}

/** Right-edge section rail on long pages: marks the section in view. */
function initRail(): void {
  const rail = document.querySelector<HTMLElement>('[data-rail]');
  if (!rail || !('IntersectionObserver' in window)) return;
  const links = Array.from(rail.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
  const byId = new Map<string, HTMLAnchorElement>();
  links.forEach((link) => byId.set(link.hash.slice(1), link));

  const setActive = (id: string) => {
    links.forEach((link) => {
      const active = link.hash.slice(1) === id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
  );
  byId.forEach((_link, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });

  // The rail stays out of the way over the home hero (it would sit on the
  // skyline) and over the navy footer at the very bottom.
  const covered = { hero: false, footer: false };
  const sync = () => rail.toggleAttribute('data-hidden', covered.hero || covered.footer);
  const hero = document.querySelector('[data-hero]');
  if (hero) {
    covered.hero = true;
    sync();
    new IntersectionObserver(
      ([entry]) => {
        covered.hero = Boolean(entry && entry.intersectionRatio > 0.3);
        sync();
      },
      { threshold: [0, 0.3, 0.6] },
    ).observe(hero);
  }
  const footer = document.querySelector('footer');
  if (footer) {
    new IntersectionObserver(
      ([entry]) => {
        covered.footer = Boolean(entry?.isIntersecting);
        sync();
      },
      { rootMargin: '0px 0px -55% 0px' },
    ).observe(footer);
  }
}

/** Smooth open and close for <details> accordions. Works without JS as a plain disclosure. */
function initAccordions(): void {
  if (reducedMotion) return;
  document.querySelectorAll<HTMLDetailsElement>('details[data-accordion]').forEach((details) => {
    const summary = details.querySelector('summary');
    const body = details.querySelector<HTMLElement>('[data-accordion-body]');
    if (!summary || !body) return;
    let animation: Animation | null = null;

    summary.addEventListener('click', (event) => {
      event.preventDefault();
      animation?.cancel();
      const opening = !details.open;
      const startHeight = details.offsetHeight;
      if (opening) details.open = true;
      details.classList.toggle('is-open', opening);
      const endHeight = opening ? details.offsetHeight : summary.offsetHeight;

      details.style.overflow = 'hidden';
      animation = details.animate(
        { height: [`${startHeight}px`, `${endHeight}px`] },
        { duration: 420, easing: 'cubic-bezier(0.6, 0, 0.2, 1)' },
      );
      animation.onfinish = () => {
        if (!opening) details.open = false;
        details.style.overflow = '';
        animation = null;
      };
      animation.oncancel = () => {
        details.style.overflow = '';
      };
    });
  });
}

function init(): void {
  window.__motion = true;
  initHeader();
  initReveals();
  initRail();
  initAccordions();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
