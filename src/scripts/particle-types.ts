/** Shared contract between the page, the particle worker and the two renderers. */
import type { LayerId } from '../lib/skyline.ts';
import type { ShapeId } from '../lib/object-shapes.ts';

/** What the page can ask of a running particle scene. */
export interface ParticleHandle {
  /** Size of the frame in CSS px, plus the device pixel ratio. */
  resize(width: number, height: number, dpr: number): void;
  /**
   * Pointer position. For the skyline, `x`/`y` run from -1 to 1 across the
   * viewport (parallax) and `fx`/`fy` are the same point in skyline frame
   * units. For an object, `x`/`y` are normalised device coordinates over its
   * own canvas and `fx`/`fy` are unused. `active` is false once the pointer has
   * moved away.
   */
  pointer(x: number, y: number, fx: number, fy: number, active: boolean): void;
  /** Draw only while the scene is on screen and the tab is in front. */
  run(on: boolean): void;
  destroy(): void;
}

export type SceneInit =
  | { kind: 'skyline'; density: number; layers: LayerId[] }
  | { kind: 'object'; shape: ShapeId; density: number; still: boolean };

export type ToWorker =
  | ({ type: 'init'; canvas: OffscreenCanvas; width: number; height: number; dpr: number } & SceneInit)
  | { type: 'resize'; width: number; height: number; dpr: number }
  | { type: 'pointer'; x: number; y: number; fx: number; fy: number; active: boolean }
  | { type: 'run'; on: boolean };

export type FromWorker = { type: 'ready' } | { type: 'failed' };
