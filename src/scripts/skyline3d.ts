/**
 * Particle Philadelphia skyline (Three.js Points, three depth layers).
 * Loaded lazily after first paint; the static SVG stays in place until this is ready.
 */
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  NormalBlending,
  OrthographicCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from 'three';
import { LAYERS, VIEW, type LayerId, type Pt, type Shape } from '../lib/skyline.ts';

interface LayerStyle {
  color: string;
  /** Lattice spacing of interior points, in frame units. */
  pitch: number;
  /** Spacing of the denser points along each edge. */
  edge: number;
  /** Point diameter in frame units. */
  size: number;
  opacity: number;
  /** How much the base of the layer dissolves into ground fog (0..1). */
  fog: number;
  /** Mouse parallax in CSS px (far moves least, close moves most). */
  parallax: number;
}

const STYLES: Record<LayerId, LayerStyle> = {
  far: { color: '#cfe3ee', pitch: 6.8, edge: 3.8, size: 3.1, opacity: 1, fog: 0.6, parallax: 3 },
  mid: { color: '#8fbad3', pitch: 5.6, edge: 2.4, size: 3.4, opacity: 1, fog: 0.35, parallax: 7 },
  close: { color: '#1f4e79', pitch: 5.6, edge: 2.8, size: 4, opacity: 0.94, fog: 0.1, parallax: 12 },
};

const ASSEMBLE_MS = 1800;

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

function inside(x: number, y: number, pts: Pt[]): boolean {
  let hit = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i]!;
    const [xj, yj] = pts[j]!;
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

/** Points on a jittered lattice inside each shape, plus a denser run along every edge. */
function samplePoints(shapes: Shape[], style: LayerStyle, density: number, random: () => number): number[] {
  const out: number[] = [];
  const pitch = style.pitch / Math.sqrt(density);
  const edgeStep = style.edge / density;

  for (const shape of shapes) {
    const { pts } = shape;

    if (shape.closed) {
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (const [x, y] of pts) {
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
      }
      for (let y = minY + pitch / 2; y < maxY; y += pitch) {
        for (let x = minX + pitch / 2; x < maxX; x += pitch) {
          const px = x + (random() - 0.5) * pitch * 0.5;
          const py = y + (random() - 0.5) * pitch * 0.5;
          if (inside(px, py, pts)) out.push(px, py);
        }
      }
    }

    const segments = shape.closed ? pts.length : pts.length - 1;
    for (let i = 0; i < segments; i++) {
      const [ax, ay] = pts[i]!;
      const [bx, by] = pts[(i + 1) % pts.length]!;
      const length = Math.hypot(bx - ax, by - ay);
      const steps = Math.max(1, Math.round(length / edgeStep));
      for (let s = 0; s < steps; s++) {
        const t = (s + random() * 0.6) / steps;
        out.push(ax + (bx - ax) * t + (random() - 0.5) * 0.9, ay + (by - ay) * t + (random() - 0.5) * 0.9);
      }
    }
  }
  return out;
}

const VERTEX = /* glsl */ `
  attribute vec3 aStart;
  attribute float aSeed;
  uniform float uProgress;
  uniform float uTime;
  uniform float uScale;
  uniform float uSize;
  uniform float uOpacity;
  uniform float uFog;
  uniform float uGround;
  varying float vAlpha;

  void main() {
    // Each particle leaves the cloud at a slightly different moment.
    float t = clamp(uProgress * 1.45 - aSeed * 0.45, 0.0, 1.0);
    float e = t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;

    vec3 p = mix(aStart, position, e);
    // Slow ambient shimmer once assembled.
    p.x += sin(uTime * 0.55 + aSeed * 43.0) * 0.8 * e;
    p.y += cos(uTime * 0.47 + aSeed * 29.0) * 0.8 * e;

    float twinkle = 0.78 + 0.22 * sin(uTime * 1.2 + aSeed * 91.0);
    float height = clamp((uGround - position.y) / 240.0, 0.0, 1.0);
    float fog = mix(1.0 - uFog, 1.0, height);
    vAlpha = uOpacity * twinkle * fog * smoothstep(0.0, 0.3, t);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = max(1.4, uSize * uScale * (1.0 + (1.0 - e) * 0.8) * (0.8 + aSeed * 0.4));
  }
`;

const FRAGMENT = /* glsl */ `
  precision mediump float;
  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.3, d) * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(uColor, a);
  }
`;

export interface SkylineOptions {
  /** 1 on desktop; about 0.4 on small screens. */
  density: number;
  /** The close layer is dropped on mobile. */
  layers: LayerId[];
}

export interface SkylineHandle {
  destroy(): void;
}

export function mountSkyline(canvas: HTMLCanvasElement, stage: HTMLElement, options: SkylineOptions): SkylineHandle | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
  } catch {
    return null;
  }
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  // Same frame as the SVG fallback, y pointing down, so HUD labels line up with both.
  const camera = new OrthographicCamera(0, VIEW.w, 0, VIEW.h, -10, 10);

  const random = mulberry32(2026);
  const groups: { group: Group; material: ShaderMaterial; style: LayerStyle }[] = [];

  for (const layer of LAYERS) {
    if (!options.layers.includes(layer.id)) continue;
    const style = STYLES[layer.id];
    const flat = samplePoints(layer.shapes, style, options.density, random);
    const count = flat.length / 2;
    const positions = new Float32Array(count * 3);
    const starts = new Float32Array(count * 3);
    const seeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const x = flat[i * 2]!;
      const y = flat[i * 2 + 1]!;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      // Scattered cloud: every particle starts well away from its place.
      const angle = random() * Math.PI * 2;
      const reach = 160 + random() * 620;
      starts[i * 3] = x + Math.cos(angle) * reach;
      starts[i * 3 + 1] = y + Math.sin(angle) * reach * 0.7 - 120 * random();
      seeds[i] = random();
    }

    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(positions, 3));
    geometry.setAttribute('aStart', new BufferAttribute(starts, 3));
    geometry.setAttribute('aSeed', new BufferAttribute(seeds, 1));

    const material = new ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: NormalBlending,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uScale: { value: 1 },
        uSize: { value: style.size },
        uOpacity: { value: style.opacity },
        uFog: { value: style.fog },
        uGround: { value: 660 },
        uColor: { value: new Color(style.color) },
      },
    });

    const points = new Points(geometry, material);
    points.frustumCulled = false;
    const group = new Group();
    group.add(points);
    scene.add(group);
    groups.push({ group, material, style });
  }

  let width = 0;
  let height = 0;
  let pxPerUnit = 1;
  const resize = () => {
    width = stage.clientWidth;
    height = stage.clientHeight;
    if (!width || !height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    pxPerUnit = width / VIEW.w;
    for (const { material } of groups) material.uniforms.uScale!.value = pxPerUnit * dpr;
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);

  // Pointer parallax: far moves least, close moves most, 12px at the limit.
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  let running = false;
  let visible = true;
  let frame = 0;
  let startTime = 0;

  const tick = (now: number) => {
    if (!running) return;
    if (!startTime) startTime = now;
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / ASSEMBLE_MS);

    pointer.x += (pointer.tx - pointer.x) * 0.045;
    pointer.y += (pointer.ty - pointer.y) * 0.045;

    for (const { group, material, style } of groups) {
      material.uniforms.uProgress!.value = progress;
      material.uniforms.uTime!.value = elapsed / 1000;
      const reach = style.parallax / pxPerUnit;
      group.position.x = -pointer.x * reach;
      group.position.y = -pointer.y * reach * 0.5;
    }

    renderer.render(scene, camera);
    frame = requestAnimationFrame(tick);
  };

  const setRunning = (next: boolean) => {
    if (next === running) return;
    running = next;
    if (running) frame = requestAnimationFrame(tick);
    else cancelAnimationFrame(frame);
  };

  // Only draw while the hero is on screen and the tab is in front.
  const visibility = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    setRunning(visible && !document.hidden);
  });
  visibility.observe(stage);
  const onVisibility = () => setRunning(visible && !document.hidden);
  document.addEventListener('visibilitychange', onVisibility);

  setRunning(true);

  return {
    destroy() {
      setRunning(false);
      resizeObserver.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointer);
      for (const { group, material } of groups) {
        group.traverse((object) => {
          if (object instanceof Points) object.geometry.dispose();
        });
        material.dispose();
      }
      renderer.dispose();
    },
  };
}
