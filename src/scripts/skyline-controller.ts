/**
 * Connects the hero to the particle skyline.
 * Preferred path: a Web Worker drawing to an OffscreenCanvas. Where that is not
 * available the renderer is imported and run on the main thread instead. If
 * neither works, nothing happens and the static SVG skyline stays in place.
 */
import type { SkylineHandle, SkylineOptions } from './skyline3d.ts';
import type { FromWorker, ToWorker } from './skyline.worker.ts';

export async function startSkyline(canvas: HTMLCanvasElement, frame: HTMLElement, options: SkylineOptions, onReady: () => void): Promise<void> {
  const size = () => ({ width: frame.clientWidth, height: frame.clientHeight, dpr: window.devicePixelRatio || 1 });

  let send: {
    resize(width: number, height: number, dpr: number): void;
    pointer(x: number, y: number): void;
    run(on: boolean): void;
  };

  if (typeof Worker !== 'undefined' && 'transferControlToOffscreen' in canvas) {
    const worker = new Worker(new URL('./skyline.worker.ts', import.meta.url), { type: 'module' });
    const post = (message: ToWorker, transfer: Transferable[] = []) => worker.postMessage(message, transfer);
    worker.addEventListener('message', (event: MessageEvent<FromWorker>) => {
      if (event.data.type === 'ready') onReady();
      else worker.terminate();
    });
    worker.addEventListener('error', () => worker.terminate());
    const offscreen = canvas.transferControlToOffscreen();
    post({ type: 'init', canvas: offscreen, ...size(), ...options }, [offscreen]);
    send = {
      resize: (width, height, dpr) => post({ type: 'resize', width, height, dpr }),
      pointer: (x, y) => post({ type: 'pointer', x, y }),
      run: (on) => post({ type: 'run', on }),
    };
  } else {
    const { createSkyline } = await import('./skyline3d.ts');
    const handle: SkylineHandle | null = createSkyline(canvas, options);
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

  // Pointer parallax, sent at most once per frame.
  let pending: { x: number; y: number } | null = null;
  window.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch') return;
      const next = { x: (event.clientX / window.innerWidth) * 2 - 1, y: (event.clientY / window.innerHeight) * 2 - 1 };
      if (!pending) {
        requestAnimationFrame(() => {
          if (pending) send.pointer(pending.x, pending.y);
          pending = null;
        });
      }
      pending = next;
    },
    { passive: true },
  );

  // Only draw while the hero is on screen and the tab is in front.
  let visible = true;
  const update = () => send.run(visible && !document.hidden);
  new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    update();
  }).observe(frame);
  document.addEventListener('visibilitychange', update);
}
