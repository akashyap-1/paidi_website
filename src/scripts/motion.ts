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

/**
 * Section navigation that follows the scroll position. Used by the right-edge
 * rail on long pages and by the FAQ's category list.
 *
 * The current section is the last one whose top has passed a line 35% of the
 * way down the viewport, so the marker changes when a section actually takes
 * over the screen, not when its first pixel appears.
 */
function initSpies(): void {
  const navs = Array.from(document.querySelectorAll<HTMLElement>('[data-spy]'));
  if (!navs.length) return;

  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const footer = document.querySelector<HTMLElement>('footer');

  const spies = navs.map((nav) => {
    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    const sections = links
      .map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }))
      .filter((item): item is { link: HTMLAnchorElement; section: HTMLElement } => Boolean(item.section));
    return { nav, sections, isRail: nav.hasAttribute('data-rail') };
  });

  const update = () => {
    const line = window.innerHeight * 0.35;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    for (const { nav, sections, isRail } of spies) {
      let current = sections[0];
      for (const item of sections) {
        if (item.section.getBoundingClientRect().top <= line) current = item;
      }
      // At the very end of the page the last section may be too short to reach the line.
      if (atBottom) {
        const last = sections[sections.length - 1];
        if (last && last.section.getBoundingClientRect().top < window.innerHeight) current = last;
      }
      for (const item of sections) {
        const active = item === current;
        item.link.classList.toggle('is-active', active);
        if (active) item.link.setAttribute('aria-current', 'true');
        else item.link.removeAttribute('aria-current');
      }

      if (isRail) {
        // The rail steps aside wherever it would sit on something: the home
        // hero's skyline, and the navy footer.
        const rail = nav.getBoundingClientRect();
        const overHero = Boolean(hero && hero.getBoundingClientRect().bottom > rail.top - 24);
        const overFooter = Boolean(footer && footer.getBoundingClientRect().top < rail.bottom + 32);
        nav.toggleAttribute('data-hidden', overHero || overFooter);
      }
    }
  };

  let ticking = false;
  const request = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      update();
    });
  };
  update();
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request, { passive: true });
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
  initSpies();
  initAccordions();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
