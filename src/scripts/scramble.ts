const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Cycles a mono label through random glyphs for about 400ms, then resolves it
 * left to right. Only ever used on mono labels, never on headlines or body copy.
 */
export function scramble(el: HTMLElement, finalText?: string): void {
  const target = finalText ?? el.dataset.scrambleText ?? el.textContent ?? '';
  el.dataset.scrambleText = target;
  if (reduced() || !target.trim()) {
    el.textContent = target;
    return;
  }

  const chars = Array.from(target);
  const hold = 400;
  const resolve = Math.min(700, 240 + chars.length * 22);
  const start = performance.now();
  let lastSwap = 0;
  let noise = chars.map(() => '');

  el.setAttribute('aria-label', target);

  const frame = (now: number) => {
    const elapsed = now - start;
    const done = elapsed <= hold ? 0 : Math.floor(((elapsed - hold) / resolve) * chars.length);

    if (now - lastSwap > 45) {
      lastSwap = now;
      noise = chars.map((c) => (/\s/.test(c) ? c : GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length))));
    }

    if (done >= chars.length) {
      el.textContent = target;
      el.removeAttribute('aria-label');
      return;
    }

    el.textContent = chars.map((c, i) => (i < done ? c : (noise[i] ?? c))).join('');
    requestAnimationFrame(frame);
  };

  requestAnimationFrame(frame);
}
