/**
 * Runs the particle skyline off the main thread on an OffscreenCanvas, so
 * loading Three.js, compiling shaders and drawing never block the page.
 */
import { createSkyline, type SkylineHandle, type SkylineOptions } from './skyline3d.ts';

export type ToWorker =
  | ({ type: 'init'; canvas: OffscreenCanvas; width: number; height: number; dpr: number } & SkylineOptions)
  | { type: 'resize'; width: number; height: number; dpr: number }
  | { type: 'pointer'; x: number; y: number }
  | { type: 'run'; on: boolean };

export type FromWorker = { type: 'ready' } | { type: 'failed' };

const scope = self as unknown as {
  postMessage(message: FromWorker): void;
  addEventListener(type: 'message', listener: (event: MessageEvent<ToWorker>) => void): void;
};

let skyline: SkylineHandle | null = null;

scope.addEventListener('message', (event) => {
  const message = event.data;
  switch (message.type) {
    case 'init': {
      skyline = createSkyline(message.canvas, { density: message.density, layers: message.layers });
      if (!skyline) {
        scope.postMessage({ type: 'failed' });
        return;
      }
      skyline.resize(message.width, message.height, message.dpr);
      skyline.run(true);
      scope.postMessage({ type: 'ready' });
      break;
    }
    case 'resize':
      skyline?.resize(message.width, message.height, message.dpr);
      break;
    case 'pointer':
      skyline?.pointer(message.x, message.y);
      break;
    case 'run':
      skyline?.run(message.on);
      break;
  }
});
