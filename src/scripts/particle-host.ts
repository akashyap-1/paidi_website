/**
 * Connects a <canvas> on the page to a particle scene.
 * Preferred path: a Web Worker drawing to an OffscreenCanvas. Where that is not
 * available the renderer is imported and run on the main thread instead. If
 * neither works, nothing happens and whatever static fallback the page has
 * stays in place.
 */
import type { FromWorker, ParticleHandle, SceneInit, ToWorker } from './particle-types.ts';
import { VIEW } from '../lib/skyline.ts';

type Remote = Pick<ParticleHandle, 'resize' | 'pointer' | 'run'>;

export async function startScene(canvas: HTMLCanvasElement, frame: HTMLElement, init: SceneInit, onReady: () => void): Promise<void> {
  const size = () => ({ width: frame.clientWidth, height: frame.clientHeight, dpr: window.devicePixelRatio || 1 });
  let send: Remote;

  if (typeof Worker !== 'undefined' && 'transferControlToOffscreen' in canvas) {
    const worker = new Worker(new URL('./particles.worker.ts', import.meta.url), { type: 'module' });
    const post = (message: ToWorker, transfer: Transferable[] = []) => worker.postMessage(message, transfer);
    worker.addEventListener('message', (event: MessageEvent<FromWorker>) => {
      if (event.data.type === 'ready') onReady();
      else worker.terminate();
    });
    worker.addEventListener('error', () => worker.terminate());
    const offscreen = canvas.transferControlToOffscreen();
    post({ type: 'init', canvas: offscreen, ...size(), ...init }, [offscreen]);
    send = {
      resize: (width, height, dpr) => post({ type: 'resize', width, height, dpr }),
      pointer: (x, y, fx, fy, active) => post({ type: 'pointer', x, y, fx, fy, active }),
      run: (on) => post({ type: 'run', on }),
    };
  } else {
    let handle: ParticleHandle | null;
    if (init.kind === 'skyline') {
      const { createSkyline } = await import('./skyline3d.ts');
      handle = createSkyline(canvas, { density: init.density, layers: init.layers });
    } else {
      const { createObject } = await import('./object3d.ts');
      handle = createObject(canvas, { shape: init.shape, density: init.density, still: init.still });
    }
    if (!handle) return;
    const { width, height, dpr } = size();
    handle.resize(width, height, dpr);
    handle.run(true);
    onReady();
    send = handle;
  }

  new ResizeObserver(() => {
    const { width, height, dpr } = size();
    send.resize(width, height, dpr);
  }).observe(frame);

  // The pointer is read anywhere on the page and sent at most once per frame.
  let last: { clientX: number; clientY: number; active: boolean; touch: boolean } | null = null;
  let queued = false;
  const flush = () => {
    queued = false;
    if (!last) return;
    const rect = frame.getBoundingClientRect();
    if (init.kind === 'skyline') {
      // Parallax across the viewport; the particles part where the cursor is in the frame.
      const inside = last.active && last.clientY > rect.top - 160 && last.clientY < rect.bottom + 40;
      // A finger gets no parallax: it would make the whole skyline jump on every tap.
      send.pointer(
        last.touch ? 0 : (last.clientX / window.innerWidth) * 2 - 1,
        last.touch ? 0 : (last.clientY / window.innerHeight) * 2 - 1,
        ((last.clientX - rect.left) / rect.width) * VIEW.w,
        ((last.clientY - rect.top) / rect.height) * VIEW.h,
        inside,
      );
    } else {
      // Normalised device coordinates over the object's own canvas (y up).
      const x = ((last.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((last.clientY - rect.top) / rect.height) * 2 - 1);
      const near = last.active && Math.abs(x) < 1.7 && Math.abs(y) < 1.7;
      send.pointer(x, y, 0, 0, near);
    }
  };
  const set = (clientX: number, clientY: number, active: boolean, touch: boolean) => {
    last = { clientX, clientY, active, touch };
    if (!queued) {
      queued = true;
      requestAnimationFrame(flush);
    }
  };

  // Mouse and pen. Touch is handled below: its pointer events are cancelled the
  // moment the page starts to scroll, which is exactly when a finger is moving.
  const track = (event: PointerEvent, active: boolean) => {
    if (event.pointerType === 'touch') return;
    set(event.clientX, event.clientY, active, false);
  };
  window.addEventListener('pointermove', (event) => track(event, true), { passive: true });
  window.addEventListener('pointerdown', (event) => track(event, true), { passive: true });
  // A pen lifting, or the mouse leaving the window, lets the particles settle.
  window.addEventListener('pointerup', (event) => event.pointerType !== 'mouse' && track(event, false), { passive: true });
  window.addEventListener('pointercancel', (event) => track(event, false), { passive: true });
  document.documentElement.addEventListener('pointerleave', (event) => track(event, false), { passive: true });

  // Touch events keep arriving while the page scrolls, so the particles part
  // under the finger as it passes over them and settle when it lifts.
  const touch = (event: TouchEvent) => {
    const finger = event.touches[0];
    if (finger) set(finger.clientX, finger.clientY, true, true);
    else if (last) set(last.clientX, last.clientY, false, true);
  };
  for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel'] as const) {
    window.addEventListener(type, touch, { passive: true });
  }
  // Scrolling moves the scene under a still cursor, so re-send the position.
  window.addEventListener(
    'scroll',
    () => {
      if (last && !queued) {
        queued = true;
        requestAnimationFrame(flush);
      }
    },
    { passive: true },
  );

  // Only draw while the scene is on screen and the tab is in front.
  let visible = true;
  const update = () => send.run(visible && !document.hidden);
  new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    update();
  }).observe(frame);
  document.addEventListener('visibilitychange', update);
}
