/**
 * A single rotating 3D particle object (a Philadelphia landmark).
 * No DOM dependencies: it runs in the particle worker on an OffscreenCanvas,
 * or on the main thread as a fallback.
 *
 * Behaviour: the points assemble from a scattered cloud the first time the
 * object comes into view, then it turns slowly. The cursor steers the turn and
 * parts the points near it.
 */
import { BufferAttribute, BufferGeometry, Color, Group, NormalBlending, PerspectiveCamera, Points, Scene, ShaderMaterial, Vector2, WebGLRenderer } from 'three';
import { buildShape, type ShapeId } from '../lib/object-shapes.ts';
import type { ParticleHandle } from './particle-types.ts';

export interface ObjectOptions {
  shape: ShapeId;
  /** 1 on desktop; lower on small screens. */
  density: number;
  /** Reduced motion: draw one assembled frame and never animate. */
  still: boolean;
}

const ASSEMBLE_MS = 1600;
const FOV = 26;

/**
 * Starting angle, tilt and motion for each object. `spin` is a full, slow turn
 * in radians per second. `swing` is used instead for long objects that would
 * vanish when seen end-on: they rock from side to side by that many radians.
 */
const POSE: Record<ShapeId, { yaw: number; tilt: number; spin: number; swing?: number; fit: number }> = {
  bell: { yaw: 0.9, tilt: 0.2, spin: 0.2, fit: 1.0 },
  cityHall: { yaw: 0.6, tilt: 0.24, spin: 0.16, fit: 0.98 },
  liberty: { yaw: 0.5, tilt: 0.14, spin: 0.16, fit: 0.98 },
  bridge: { yaw: 0.5, tilt: 0.22, spin: 0, swing: 0.42, fit: 1.9 },
  comcast: { yaw: 0.7, tilt: 0.12, spin: 0.16, fit: 0.98 },
};

const VERTEX = /* glsl */ `
  attribute vec3 aStart;
  attribute float aSeed;
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  uniform float uAspect;
  uniform float uPush;
  uniform float uDistance;
  uniform vec2 uMouse;
  varying float vAlpha;
  varying float vDepth;

  void main() {
    float t = clamp(uProgress * 1.45 - aSeed * 0.45, 0.0, 1.0);
    float e = t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;

    vec3 p = mix(aStart, position, e);
    vec4 view = modelViewMatrix * vec4(p, 1.0);
    vec4 clip = projectionMatrix * view;

    // The cursor parts the points in screen space.
    vec2 ndc = clip.xy / clip.w;
    vec2 away = (ndc - uMouse) * vec2(uAspect, 1.0);
    float reach = smoothstep(0.46, 0.0, length(away));
    ndc += (normalize(away + vec2(0.0001)) / vec2(uAspect, 1.0)) * reach * reach * uPush * (0.5 + aSeed) * e;
    clip.xy = ndc * clip.w;
    gl_Position = clip;

    // Near points are larger and darker; far points recede.
    vDepth = clamp((-view.z - (uDistance - 1.0)) / 2.0, 0.0, 1.0);
    float twinkle = 0.82 + 0.18 * sin(uTime * 1.2 + aSeed * 91.0);
    vAlpha = smoothstep(0.0, 0.3, t) * mix(1.0, 0.5, vDepth) * twinkle;
    gl_PointSize = max(1.3, uSize * (1.0 + (1.0 - e) * 0.8) * (0.8 + aSeed * 0.4) * mix(1.3, 0.78, vDepth));
  }
`;

const FRAGMENT = /* glsl */ `
  precision mediump float;
  uniform vec3 uNear;
  uniform vec3 uFar;
  varying float vAlpha;
  varying float vDepth;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.3, d) * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(mix(uNear, uFar, vDepth), a);
  }
`;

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

export function createObject(canvas: HTMLCanvasElement | OffscreenCanvas, options: ObjectOptions): ParticleHandle | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
  } catch {
    return null;
  }
  renderer.setClearColor(0x000000, 0);

  const pose = POSE[options.shape];
  const positions = buildShape(options.shape, options.density);
  const count = positions.length / 3;
  const starts = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const random = mulberry32(1682);
  for (let i = 0; i < count; i++) {
    // Scattered cloud: each point starts on a much larger shell around its place.
    const angle = random() * Math.PI * 2;
    const lift = (random() - 0.5) * 2;
    const reach = 1.2 + random() * 2.2;
    starts[i * 3] = positions[i * 3]! + Math.cos(angle) * reach;
    starts[i * 3 + 1] = positions[i * 3 + 1]! + lift * reach * 0.8;
    starts[i * 3 + 2] = positions[i * 3 + 2]! + Math.sin(angle) * reach;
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
      uProgress: { value: options.still ? 1 : 0 },
      uTime: { value: 0 },
      uSize: { value: 3 },
      uAspect: { value: 1 },
      uPush: { value: 0 },
      uDistance: { value: 4.4 },
      uMouse: { value: new Vector2(-9, -9) },
      uNear: { value: new Color('#12283b') },
      uFar: { value: new Color('#8fbad3') },
    },
  });

  const points = new Points(geometry, material);
  points.frustumCulled = false;
  const group = new Group();
  group.add(points);
  group.rotation.set(pose.tilt, pose.yaw, 0);
  const scene = new Scene();
  scene.add(group);

  const camera = new PerspectiveCamera(FOV, 1, 0.1, 50);

  const pointer = { x: 0, y: 0, tx: 0, ty: 0, mx: -9, my: -9, strength: 0, target: 0, placed: false };
  let running = false;
  let frame = 0;
  let startTime = 0;

  const draw = (elapsed: number) => {
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    pointer.strength += (pointer.target - pointer.strength) * 0.08;

    material.uniforms.uProgress!.value = options.still ? 1 : Math.min(1, elapsed / ASSEMBLE_MS);
    material.uniforms.uTime!.value = elapsed / 1000;
    material.uniforms.uPush!.value = 0.2 * pointer.strength;
    (material.uniforms.uMouse!.value as Vector2).set(pointer.mx, pointer.my);

    // A slow turn, steered a little by the cursor.
    const seconds = options.still ? 0 : elapsed / 1000;
    const turn = pose.swing ? Math.sin(seconds * 0.35) * pose.swing : seconds * pose.spin;
    group.rotation.y = pose.yaw + turn + pointer.x * (pose.swing ? 0.35 : 0.7);
    group.rotation.x = pose.tilt + pointer.y * 0.22;
    renderer.render(scene, camera);
  };

  const tick = (now: number) => {
    if (!running) return;
    if (!startTime) startTime = now;
    draw(now - startTime);
    frame = requestAnimationFrame(tick);
  };

  return {
    resize(width, height, dpr) {
      if (!width || !height) return;
      const ratio = Math.min(dpr || 1, 2);
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
      const aspect = width / height;
      camera.aspect = aspect;
      // Far enough back that the unit sphere fits the shorter side of the frame.
      const half = (FOV / 2) * (Math.PI / 180);
      const fitV = 1 / Math.sin(half);
      const fitH = 1 / Math.sin(Math.atan(Math.tan(half) * aspect));
      const distance = Math.max(fitV, fitH) / pose.fit;
      camera.position.set(0, 0, distance);
      camera.updateProjectionMatrix();
      material.uniforms.uAspect!.value = aspect;
      material.uniforms.uDistance!.value = distance;
      material.uniforms.uSize!.value = Math.max(2.1, Math.min(width, height) / 190) * ratio;
      if (options.still) draw(0);
    },
    pointer(x, y, _fx, _fy, active) {
      if (options.still) return;
      // x and y arrive as normalised device coordinates over this object's own canvas.
      pointer.tx = Math.max(-1, Math.min(1, x));
      pointer.ty = Math.max(-1, Math.min(1, -y));
      pointer.mx = x;
      pointer.my = y;
      pointer.target = active ? 1 : 0;
      if (!active) {
        pointer.tx = 0;
        pointer.ty = 0;
      }
    },
    run(on) {
      if (options.still || on === running) return;
      running = on;
      if (running) frame = requestAnimationFrame(tick);
      else cancelAnimationFrame(frame);
    },
    destroy() {
      running = false;
      cancelAnimationFrame(frame);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
