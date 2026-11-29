/**
 * Philadelphia landmarks as 3D point clouds, authored by hand from simple
 * solids (lathes, boxes and lines). Nothing is traced or imported.
 *
 * Each builder returns points centred on the origin and scaled so the object
 * fits inside a sphere of radius 1.
 */

export type ShapeId = 'bell' | 'cityHall' | 'liberty' | 'bridge' | 'comcast';

type V3 = [number, number, number];

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class Cloud {
  readonly pts: number[] = [];
  private readonly random = mulberry32(1776);

  /** `step` is the spacing between points; `density` below scales every spacing. */
  constructor(private readonly step: number) {}

  add(x: number, y: number, z: number): void {
    this.pts.push(x, y, z);
  }

  line(a: V3, b: V3, spacing = 1): void {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const count = Math.max(2, Math.round(length / (this.step * spacing)));
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      this.add(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
    }
  }

  ring(radius: number, y: number, skip?: (angle: number, y: number) => boolean, spacing = 1, cx = 0, cz = 0): void {
    if (radius < this.step * 0.5) {
      this.add(cx, y, cz);
      return;
    }
    const count = Math.max(6, Math.round((2 * Math.PI * radius) / (this.step * spacing)));
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      if (skip?.(angle, y)) continue;
      this.add(cx + Math.cos(angle) * radius, y, cz + Math.sin(angle) * radius);
    }
  }

  /**
   * A surface of revolution. `profile` is [radius, height] pairs from bottom to
   * top. Draws a dense ring at every profile vertex, evenly spaced meridians,
   * and a lighter scatter over the surface between them.
   */
  lathe(profile: [number, number][], options: { meridians?: number; fill?: number; skip?: (angle: number, y: number) => boolean; cx?: number; cz?: number } = {}): void {
    const { meridians = 16, fill = 1, skip, cx = 0, cz = 0 } = options;
    for (const [radius, y] of profile) this.ring(radius, y, skip, 0.8, cx, cz);

    for (let i = 0; i < profile.length - 1; i++) {
      const [r0, y0] = profile[i]!;
      const [r1, y1] = profile[i + 1]!;
      const length = Math.hypot(r1 - r0, y1 - y0);
      const steps = Math.max(1, Math.round(length / this.step));

      for (let m = 0; m < meridians; m++) {
        const angle = (m / meridians) * Math.PI * 2;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const y = y0 + (y1 - y0) * t;
          if (skip?.(angle, y)) continue;
          const radius = r0 + (r1 - r0) * t;
          this.add(cx + Math.cos(angle) * radius, y, cz + Math.sin(angle) * radius);
        }
      }

      const area = Math.PI * (r0 + r1) * length;
      const scatter = Math.round((area / (this.step * this.step)) * 0.22 * fill);
      for (let n = 0; n < scatter; n++) {
        const t = this.random();
        const angle = this.random() * Math.PI * 2;
        const y = y0 + (y1 - y0) * t;
        if (skip?.(angle, y)) continue;
        const radius = r0 + (r1 - r0) * t;
        this.add(cx + Math.cos(angle) * radius, y, cz + Math.sin(angle) * radius);
      }
    }
  }

  /** A box standing on `y0`: crisp edges, and a lighter grid on its four walls. */
  box(cx: number, y0: number, cz: number, width: number, height: number, depth: number, wall = 1): void {
    const x0 = cx - width / 2;
    const x1 = cx + width / 2;
    const z0 = cz - depth / 2;
    const z1 = cz + depth / 2;
    const y1 = y0 + height;
    const corners: [number, number][] = [
      [x0, z0],
      [x1, z0],
      [x1, z1],
      [x0, z1],
    ];
    corners.forEach(([x, z], index) => {
      const [nx, nz] = corners[(index + 1) % 4]!;
      this.line([x, y0, z], [x, y1, z], 0.8);
      this.line([x, y0, z], [nx, y0, nz], 0.8);
      this.line([x, y1, z], [nx, y1, nz], 0.8);

      // Wall between this corner and the next: a loose, jittered grid of "windows".
      if (wall <= 0) return;
      const pitch = this.step * 2.3 / wall;
      const span = Math.hypot(nx - x, nz - z);
      const columns = Math.floor(span / pitch);
      const rows = Math.floor(height / pitch);
      for (let c = 1; c < columns; c++) {
        for (let r = 1; r < rows; r++) {
          const t = c / columns + (this.random() - 0.5) * 0.02;
          this.add(x + (nx - x) * t, y0 + (r / rows) * height, z + (nz - z) * t);
        }
      }
    });
  }

  /** Centres the cloud and scales it to fit a sphere of radius 1. */
  finish(): Float32Array {
    const { pts } = this;
    const min: V3 = [Infinity, Infinity, Infinity];
    const max: V3 = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < pts.length; i += 3) {
      for (let axis = 0; axis < 3; axis++) {
        min[axis] = Math.min(min[axis]!, pts[i + axis]!);
        max[axis] = Math.max(max[axis]!, pts[i + axis]!);
      }
    }
    const centre: V3 = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2];
    let radius = 0;
    for (let i = 0; i < pts.length; i += 3) {
      radius = Math.max(radius, Math.hypot(pts[i]! - centre[0], pts[i + 1]! - centre[1], pts[i + 2]! - centre[2]));
    }
    const out = new Float32Array(pts.length);
    for (let i = 0; i < pts.length; i += 3) {
      out[i] = (pts[i]! - centre[0]) / radius;
      out[i + 1] = (pts[i + 1]! - centre[1]) / radius;
      out[i + 2] = (pts[i + 2]! - centre[2]) / radius;
    }
    return out;
  }
}

/** The Liberty Bell: a lathe with the crack left open, its yoke and its clapper. */
function bell(step: number): Float32Array {
  const cloud = new Cloud(step);
  const crackAt = (y: number) => 0.5 + Math.sin(y * 10) * 0.07 + y * 0.12;
  const crack = (angle: number, y: number) => {
    if (y > 0.98) return false;
    const width = 0.05 * (1 - y * 0.6) + 0.012;
    const delta = Math.atan2(Math.sin(angle - crackAt(y)), Math.cos(angle - crackAt(y)));
    return Math.abs(delta) < width;
  };
  cloud.lathe(
    [
      [1.0, 0],
      [0.99, 0.05],
      [0.9, 0.13],
      [0.8, 0.27],
      [0.72, 0.47],
      [0.67, 0.73],
      [0.63, 1.0],
      [0.57, 1.2],
      [0.44, 1.36],
      [0.24, 1.45],
      [0.02, 1.48],
    ],
    { meridians: 20, skip: crack },
  );
  // Inner lip, so the mouth reads as hollow.
  cloud.ring(0.9, 0.0, crack);
  // Clapper.
  cloud.line([0, 1.4, 0], [0, 0.16, 0]);
  cloud.lathe(
    [
      [0.02, -0.02],
      [0.1, 0.04],
      [0.12, 0.12],
      [0.06, 0.2],
    ],
    { meridians: 8, fill: 2 },
  );
  // Crown straps and the wooden yoke.
  cloud.box(-0.2, 1.46, 0, 0.07, 0.16, 0.2, 0);
  cloud.box(0.2, 1.46, 0, 0.07, 0.16, 0.2, 0);
  cloud.box(0, 1.62, 0, 2.0, 0.26, 0.36, 1.4);
  return cloud.finish();
}

/** City Hall: the square block, corner pavilions, and the clock tower with its statue. */
function cityHall(step: number): Float32Array {
  const cloud = new Cloud(step);
  cloud.box(0, 0, 0, 1.9, 0.44, 1.9, 1.2);
  cloud.box(0, 0.44, 0, 1.66, 0.12, 1.66, 0);
  for (const [x, z] of [
    [-0.8, -0.8],
    [0.8, -0.8],
    [0.8, 0.8],
    [-0.8, 0.8],
  ] as [number, number][]) {
    cloud.box(x, 0.44, z, 0.34, 0.2, 0.34, 0);
  }
  // Tower shaft, then the round upper stages.
  cloud.box(0, 0.44, 0, 0.5, 1.2, 0.5, 1.3);
  cloud.lathe(
    [
      [0.25, 1.64],
      [0.25, 2.08],
      [0.19, 2.16],
      [0.19, 2.38],
      [0.13, 2.48],
      [0.085, 2.64],
      [0.05, 2.74],
      [0.05, 2.82],
      [0.028, 2.85],
      [0.02, 3.03],
    ],
    { meridians: 12, fill: 1.6 },
  );
  // Clock faces on the four sides.
  for (let side = 0; side < 4; side++) {
    const angle = (side / 4) * Math.PI * 2;
    const cx = Math.cos(angle) * 0.25;
    const cz = Math.sin(angle) * 0.25;
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      cloud.add(cx - Math.sin(angle) * Math.cos(a) * 0.09, 1.88 + Math.sin(a) * 0.09, cz + Math.cos(angle) * Math.cos(a) * 0.09);
    }
  }
  return cloud.finish();
}

/** A stepped tower: square tiers that narrow to a spire. */
function steppedTower(cloud: Cloud, cx: number, cz: number, tiers: [number, number, number][], spireTop: number): void {
  for (const [width, y0, y1] of tiers) cloud.box(cx, y0, cz, width, y1 - y0, width, width > 0.5 ? 1.1 : 0.6);
  const last = tiers[tiers.length - 1]!;
  cloud.line([cx, last[2], cz], [cx, spireTop, cz], 0.7);
}

/** One and Two Liberty Place. */
function liberty(step: number): Float32Array {
  const cloud = new Cloud(step);
  steppedTower(
    cloud,
    -0.5,
    0.16,
    [
      [0.8, 0, 3.3],
      [0.66, 3.3, 3.56],
      [0.52, 3.56, 3.86],
      [0.38, 3.86, 4.16],
      [0.24, 4.16, 4.44],
      [0.1, 4.44, 4.64],
    ],
    5.0,
  );
  steppedTower(
    cloud,
    0.56,
    -0.2,
    [
      [0.86, 0, 2.92],
      [0.7, 2.92, 3.18],
      [0.54, 3.18, 3.48],
      [0.38, 3.48, 3.74],
      [0.2, 3.74, 3.94],
      [0.08, 3.94, 4.06],
    ],
    4.42,
  );
  return cloud.finish();
}

/** A suspension bridge: two towers, deck, main cables and suspenders. */
function bridge(step: number): Float32Array {
  const cloud = new Cloud(step);
  const half = 3;
  const towerX = 1.5;
  const top = 1.3;
  const deck = 0.08;
  const rail = 0.24;

  cloud.box(0, 0, 0, half * 2, deck, rail * 2 + 0.1, 0);
  for (let x = -half; x <= half; x += 0.3) cloud.line([x, 0, -rail], [x, 0, rail], 1.4);

  for (const x of [-towerX, towerX]) {
    for (const z of [-rail, rail]) cloud.box(x, -0.7, z, 0.1, top + 0.7, 0.1, 0);
    cloud.line([x, top, -rail], [x, top, rail]);
    cloud.line([x, 0.7, -rail], [x, 0.7, rail]);
    for (let y = 0.1; y < top - 0.1; y += 0.3) {
      cloud.line([x, y, -rail], [x, y + 0.3, rail], 1.2);
      cloud.line([x, y, rail], [x, y + 0.3, -rail], 1.2);
    }
  }

  const cableY = (x: number) => {
    const ax = Math.abs(x);
    if (ax <= towerX) return 0.22 + (top - 0.22) * (ax / towerX) ** 2;
    const t = (ax - towerX) / (half - towerX);
    return top + (deck - top) * (1 - (1 - t) ** 2);
  };
  for (const z of [-rail, rail]) {
    for (let x = -half; x < half; x += step * 0.8) cloud.add(x, cableY(x), z);
    for (let x = -half + 0.2; x < half; x += 0.2) {
      if (Math.abs(Math.abs(x) - towerX) < 0.08) continue;
      cloud.line([x, cableY(x), z], [x, deck, z], 1.3);
    }
  }
  return cloud.finish();
}

/** The Comcast Technology Center (with its mast) and the Comcast Center (with its notched crown). */
function comcast(step: number): Float32Array {
  const cloud = new Cloud(step);
  cloud.box(-0.55, 0, 0.1, 0.66, 4.7, 0.66, 1.1);
  cloud.box(-0.55, 4.7, 0.1, 0.44, 0.52, 0.44, 0.8);
  cloud.box(-0.55, 5.22, 0.1, 0.14, 0.2, 0.14, 0);
  cloud.line([-0.55, 5.42, 0.1], [-0.55, 5.95, 0.1], 0.7);

  cloud.box(0.5, 0, -0.12, 0.84, 5.0, 0.56, 1.1);
  cloud.box(0.21, 5.0, -0.12, 0.26, 0.24, 0.56, 0);
  cloud.box(0.79, 5.0, -0.12, 0.26, 0.24, 0.56, 0);
  return cloud.finish();
}

const BUILDERS: Record<ShapeId, { build: (step: number) => Float32Array; step: number }> = {
  bell: { build: bell, step: 0.034 },
  cityHall: { build: cityHall, step: 0.036 },
  liberty: { build: liberty, step: 0.05 },
  bridge: { build: bridge, step: 0.045 },
  comcast: { build: comcast, step: 0.056 },
};

/** `density` 1 is the desktop point count; lower values space the points further apart. */
export function buildShape(id: ShapeId, density = 1): Float32Array {
  const { build, step } = BUILDERS[id];
  return build(step / Math.sqrt(density));
}
