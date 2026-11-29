/**
 * Runs every particle scene (the hero skyline and the 3D landmark objects) off
 * the main thread on an OffscreenCanvas, so loading Three.js, compiling shaders
 * and drawing never block the page. One worker file serves both kinds of scene,
 * which keeps Three.js in a single download.
 */
import { createSkyline } from './skyline3d.ts';
import { createObject } from './object3d.ts';
import type { FromWorker, ParticleHandle, ToWorker } from './particle-types.ts';

const scope = self as unknown as {
  postMessage(message: FromWorker): void;
  addEventListener(type: 'message', listener: (event: MessageEvent<ToWorker>) => void): void;
};

let scene: ParticleHandle | null = null;
/** `run` can arrive before `init` has finished; remember the latest request. */
let wantRunning = true;

scope.addEventListener('message', (event) => {
  const message = event.data;
  switch (message.type) {
    case 'init': {
      scene =
        message.kind === 'skyline'
          ? createSkyline(message.canvas, { density: message.density, layers: message.layers })
          : createObject(message.canvas, { shape: message.shape, density: message.density, still: message.still });
      if (!scene) {
        scope.postMessage({ type: 'failed' });
        return;
      }
      scene.resize(message.width, message.height, message.dpr);
      scene.run(wantRunning);
      scope.postMessage({ type: 'ready' });
      break;
    }
    case 'resize':
      scene?.resize(message.width, message.height, message.dpr);
      break;
    case 'pointer':
      scene?.pointer(message.x, message.y, message.fx, message.fy, message.active);
      break;
    case 'run':
      wantRunning = message.on;
      scene?.run(message.on);
      break;
  }
});
