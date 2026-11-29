/**
 * The Philadelphia skyline as stylized polygons, drawn by hand for this site
 * (generic architectural silhouettes; nothing traced from a photograph).
 *
 * One source of truth for two renderers:
 *   - SkylineSvg.astro  static dot-pattern SVG (fallback, 404, Services hero)
 *   - skyline3d.ts      Three.js particles sampled inside the same shapes
 *
 * Coordinates are SVG units in a 1600 × 700 frame, y pointing down.
 */

export const VIEW = { w: 1600, h: 700 } as const;

export type Pt = [number, number];

export interface Shape {
  pts: Pt[];
  /** Closed shapes are filled silhouettes; open ones are thin lines (cables, antennas). */
  closed: boolean;
}

export type LayerId = 'far' | 'mid' | 'close';

export interface Layer {
  id: LayerId;
  shapes: Shape[];
}

/** Landmarks the hero's HUD labels point at (the tip of each spire). */
export const LANDMARKS = {
  cityHall: { x: 850, y: 365 },
  libertyPlace: { x: 1150, y: 155 },
} as const;

const MID_GROUND = 655;
const FAR_GROUND = 648;

/** Symmetric profile around `cx`: pairs of [half-width, height above ground], bottom to top. */
function profile(cx: number, ground: number, steps: Pt[]): Shape {
  const left: Pt[] = steps.map(([half, height]) => [cx - half, ground - height]);
  const right: Pt[] = steps.map(([half, height]) => [cx + half, ground - height] as Pt).reverse();
  return { pts: [...left, ...right], closed: true };
}

function box(cx: number, width: number, height: number, ground: number): Shape {
  return profile(cx, ground, [
    [width / 2, 0],
    [width / 2, height],
  ]);
}

/** A plain tower with a small rooftop setback, so flat tops do not all look alike. */
function tower(cx: number, width: number, height: number, ground: number, cap = 0.6): Shape {
  const half = width / 2;
  return profile(cx, ground, [
    [half, 0],
    [half, height - 10],
    [half * cap, height - 10],
    [half * cap, height],
  ]);
}

function line(...pts: Pt[]): Shape {
  return { pts, closed: false };
}

/** Small deterministic PRNG so the far layer is identical on every build. */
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

// ---------------------------------------------------------------------------
// Far layer: low distant blocks, a little taller behind the main cluster.
// ---------------------------------------------------------------------------
function farLayer(): Shape[] {
  const random = mulberry32(7);
  const shapes: Shape[] = [];
  let x = -30;
  while (x < VIEW.w + 30) {
    const width = 38 + random() * 54;
    const behindCluster = x > 960;
    const height = behindCluster ? 130 + random() * 210 : 46 + random() * 112;
    shapes.push(random() > 0.55 ? tower(x + width / 2, width, height, FAR_GROUND, 0.5) : box(x + width / 2, width, height, FAR_GROUND));
    x += width + 6 + random() * 14;
  }
  return shapes;
}

// ---------------------------------------------------------------------------
// Mid layer: the recognizable profile.
// ---------------------------------------------------------------------------
function midLayer(): Shape[] {
  const g = MID_GROUND;
  return [
    // Low rise on the left, under the headline.
    box(36, 64, 66, g),
    tower(104, 58, 98, g),
    box(168, 52, 76, g),
    tower(232, 62, 118, g, 0.5),
    box(300, 56, 88, g),
    tower(366, 64, 132, g),
    box(434, 52, 100, g),
    tower(498, 60, 124, g, 0.7),
    tower(563, 58, 150, g, 0.5),
    box(628, 56, 176, g),
    tower(692, 60, 214, g),
    box(744, 34, 128, g),

    // City Hall: broad base, mansard roof, clock tower, dome and statue.
    profile(850, g, [
      [85, 0],
      [85, 56],
      [74, 74],
      [24, 74],
      [24, 150],
      [20, 150],
      [20, 196],
      [15, 204],
      [15, 226],
      [10, 236],
      [7, 252],
      [4, 262],
      [4, 270],
      [2, 273],
      [1.5, 290],
    ]),

    tower(966, 54, 188, g),
    tower(1034, 62, 246, g, 0.45),

    // One Liberty Place: stepped gables rising to a spire.
    profile(1150, g, [
      [39, 0],
      [39, 330],
      [33, 346],
      [33, 356],
      [26, 376],
      [26, 386],
      [19, 406],
      [19, 416],
      [12, 436],
      [12, 444],
      [5, 462],
      [1.6, 468],
      [1.3, 500],
    ]),

    // Two Liberty Place: the shorter, broader twin.
    profile(1238, g, [
      [42, 0],
      [42, 292],
      [35, 308],
      [35, 318],
      [27, 338],
      [27, 348],
      [19, 366],
      [19, 374],
      [10, 394],
      [4, 404],
      [1.3, 440],
    ]),

    // A pyramid-capped tower between the Liberty pair and the Comcast pair.
    profile(1318, g, [
      [31, 0],
      [31, 318],
      [25, 318],
      [25, 330],
      [1, 380],
    ]),

    // Comcast Technology Center: slender shaft, setback, lantern and mast.
    profile(1396, g, [
      [35, 0],
      [35, 470],
      [24, 470],
      [24, 522],
      [6, 522],
      [6, 540],
      [2, 540],
      [1.3, 590],
    ]),

    // Comcast Center: a tall glass box with a notch cut into the crown.
    profile(1494, g, [
      [43, 0],
      [43, 510],
      [17, 510],
      [17, 488],
      [0.5, 488],
    ]),

    tower(1574, 56, 300, g, 0.5),
  ];
}

// ---------------------------------------------------------------------------
// Close layer: a suspension-bridge edge and a rooftop, for foreground depth.
// ---------------------------------------------------------------------------
function closeLayer(): Shape[] {
  const shapes: Shape[] = [];
  const deckY = (x: number) => 672 - ((x - 380) / 600) * 10;
  const towerX = 660;
  const towerTop = 556;

  // Deck.
  shapes.push({
    pts: [
      [380, deckY(380)],
      [980, deckY(980)],
      [980, deckY(980) + 7],
      [380, deckY(380) + 7],
    ],
    closed: true,
  });

  // Tower: two legs with cross bracing, and a pier below the deck.
  shapes.push(box(towerX - 9, 5, 700 - towerTop, 700));
  shapes.push(box(towerX + 9, 5, 700 - towerTop, 700));
  for (let y = towerTop + 6; y < deckY(towerX) - 20; y += 26) {
    shapes.push(line([towerX - 9, y], [towerX + 9, y + 22]));
    shapes.push(line([towerX + 9, y], [towerX - 9, y + 22]));
  }
  shapes.push(line([towerX - 13, towerTop], [towerX + 13, towerTop]));

  // Main cable (two parabolic spans) and the suspenders hanging from it.
  const cableY = (x: number) => {
    const span = x < towerX ? towerX - 380 : 980 - towerX;
    const t = Math.abs(x - towerX) / span;
    const sag = deckY(x) - 10;
    return towerTop + (sag - towerTop) * (1 - (1 - t) * (1 - t));
  };
  const cable: Pt[] = [];
  for (let x = 380; x <= 980; x += 10) cable.push([x, cableY(x)]);
  shapes.push({ pts: cable, closed: false });
  for (let x = 404; x < 980; x += 24) {
    if (Math.abs(x - towerX) < 14) continue;
    shapes.push(line([x, cableY(x)], [x, deckY(x)]));
  }

  // Rooftop edge, lower right: parapet, a water tank on legs and an antenna.
  shapes.push(box(1452, 150, 30, 700));
  shapes.push(box(1562, 96, 50, 700));
  shapes.push(
    profile(1568, 650, [
      [13, 14],
      [13, 36],
      [1, 46],
    ]),
  );
  shapes.push(line([1558, 650], [1558, 636]), line([1578, 650], [1578, 636]));
  shapes.push(line([1420, 670], [1420, 612]), line([1412, 630], [1428, 630]));

  return shapes;
}

export const LAYERS: Layer[] = [
  { id: 'far', shapes: farLayer() },
  { id: 'mid', shapes: midLayer() },
  { id: 'close', shapes: closeLayer() },
];

/** SVG path data for a shape. */
export function toPath(shape: Shape): string {
  const d = shape.pts.map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${round(x)} ${round(y)}`).join('');
  return shape.closed ? `${d}Z` : d;
}

function round(value: number): number {
  return Math.round(value * 10) / 10;
}
