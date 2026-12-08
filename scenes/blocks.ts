import {
  Color,
  DirectionalLight,
  HemisphereLight,
  InstancedMesh,
  MathUtils,
  MeshStandardMaterial,
  Object3D,
  PCFShadowMap,
  PointLight,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import run from './run';

// The same 120 blocks take a new shape at each step. canvas.dataset.step picks the shape.
const COUNT = 120;
const BLUE = new Color('#3f6dff');
const SKY = new Color('#86a8ff');
const ICE = new Color('#d6e2ff');
const SPARK = new Color('#ffb648');

type Block = {
  x: number;
  y: number;
  z: number;
  size: number;
  color: Color;
  turn?: number;
};

/** Loose pieces: nothing fits together yet. */
const loose = (): Block[] =>
  Array.from({ length: COUNT }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / COUNT;
    const a = i * 2.39996;
    const r = 2 + ((i * 37) % 100) / 38;
    const flat = Math.sqrt(1 - y * y);
    return {
      x: Math.cos(a) * flat * r,
      y: y * r,
      z: Math.sin(a) * flat * r,
      size: 0.28 + ((i * 53) % 100) / 190,
      color: i % 17 === 0 ? SPARK : [BLUE, SKY, ICE][i % 3],
    };
  });

/** A database: three discs. */
const database = (): Block[] =>
  [1.75, 0, -1.75].flatMap((y, disc) =>
    [
      [22, 2.75],
      [13, 1.8],
      [5, 0.85],
    ].flatMap(([n, r]) =>
      Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        const lit = disc === 1 && n === 22 && i > 3 && i < 9;
        return {
          x: Math.cos(a) * r,
          y,
          z: Math.sin(a) * r,
          turn: -a,
          size: 0.74,
          color: lit ? SPARK : [SKY, BLUE, BLUE][disc],
        };
      }),
    ),
  );

/** One API in the middle, eight lines out. */
const hub = (): Block[] => {
  const blocks: Block[] = [];
  const steps = [-1.5, -0.5, 0.5, 1.5];
  for (const x of steps)
    for (const y of steps)
      for (const z of steps)
        if (Math.abs(x) + Math.abs(y) + Math.abs(z) < 4.5)
          blocks.push({ x: x * 0.52, y: y * 0.52, z: z * 0.52, size: 0.5, color: SPARK });
  for (const x of [-1, 1])
    for (const y of [-1, 1])
      for (const z of [-1, 1]) {
        for (let i = 0; i < 7; i++) {
          const r = 0.95 + i * 0.22;
          blocks.push({ x: x * r, y: y * r, z: z * r, size: 0.2, color: ICE });
        }
        blocks.push({ x: x * 2.6, y: y * 2.6, z: z * 2.6, size: 0.95, color: BLUE });
      }
  return blocks;
};

const frame = (
  n: number,
  w: number,
  h: number,
  x: number,
  y: number,
  z: number,
  color: Color,
) =>
  Array.from({ length: n }, (_, i): Block => {
    let d = (i / n) * 2 * (w + h);
    const at = (px: number, py: number) => ({
      x: x - w / 2 + px,
      y: y - h / 2 + py,
      z,
      size: 0.4,
      color,
    });
    if (d < w) return at(d, 0);
    if ((d -= w) < h) return at(w, d);
    if ((d -= h) < w) return at(w - d, h);
    return at(0, h - (d - w));
  });

const bar = (n: number, w: number, x: number, y: number, z: number, color: Color) =>
  Array.from({ length: n }, (_, i): Block => ({
    x: x - w / 2 + ((i + 1) * w) / (n + 1),
    y,
    z,
    size: 0.4,
    color,
  }));

/** A browser, a desktop window and a phone. */
const apps = (): Block[] => [
  ...frame(44, 5.6, 3.8, -0.3, 0.9, -1.4, BLUE),
  ...bar(12, 5.6, -0.3, 2.15, -1.4, BLUE),
  ...frame(28, 3.4, 2.6, 1.7, -1.1, 0.4, SKY),
  ...bar(7, 3.4, 1.7, -0.45, 0.4, SKY),
  ...frame(20, 1.6, 2.8, -2.2, -1.2, 1.8, ICE),
  ...[4, 2, 3].flatMap((n, col) =>
    Array.from({ length: n }, (_, i) => ({
      x: -2.2 + col * 0.8,
      y: -0.1 + i * 0.5,
      z: -1.4,
      size: 0.42,
      color: SPARK,
    })),
  ),
];

/** Fifteen containers, rolled out in a wave. */
const containers = (): Block[] =>
  Array.from({ length: COUNT }, (_, i) => {
    const box = Math.floor(i / 8);
    const side = (bit: number) => ((i >> bit) & 1 ? 0.3 : -0.3);
    return {
      x: ((box % 5) - 2) * 1.6 + side(0),
      y: side(1),
      z: (Math.floor(box / 5) - 1) * 1.9 + side(2),
      size: 0.58,
      color: box === 7 ? SPARK : [BLUE, SKY, ICE][(box * 2 + Math.floor(box / 5)) % 3],
    };
  });

const SHAPES = [loose, database, hub, apps, containers].map((make) => make());
// Each step's camera angle: how far the blocks are turned and tipped.
const VIEWS = [
  [0, 0.2],
  [0.4, 0.5],
  [0.5, 0.35],
  [-0.35, 0.1],
  [0.6, 0.75],
];

const blocks = (canvas: HTMLCanvasElement) =>
  run(canvas, ({ scene, camera, renderer, still, signal }) => {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFShadowMap;
    camera.position.set(0, 0, 21);

    const sun = new DirectionalLight('#ffffff', 3.2);
    sun.position.set(4, 8, 7);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.normalBias = 0.04;
    Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
    const glow = new PointLight('#4f7dff', 60);
    glow.position.set(-5, -4, 4);
    scene.add(sun, glow, new HemisphereLight('#cfdcff', '#1b2f86', 1.6));

    const mesh = new InstancedMesh(
      new RoundedBoxGeometry(1, 1, 1, 3, 0.14),
      new MeshStandardMaterial({ roughness: 0.42 }),
      COUNT,
    );
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    scene.add(mesh);

    const step = () => Number(canvas.dataset.step);
    const now = SHAPES[step()].map((b) => ({ ...b, turn: 0, color: b.color.clone() }));
    const at = new Object3D();

    const tilt = { x: 0, y: 0 };
    if (!still) {
      addEventListener(
        'pointermove',
        (e) => {
          tilt.x = e.clientX / innerWidth - 0.5;
          tilt.y = e.clientY / innerHeight - 0.5;
        },
        { signal },
      );
    }

    return (time, delta) => {
      const shape = step();
      const [turn, tip] = VIEWS[shape];
      const ease = (speed: number) => (still ? 1 : 1 - Math.exp(-delta * speed));
      mesh.rotation.y = MathUtils.lerp(
        mesh.rotation.y,
        turn + Math.sin(time * 0.35) * 0.22 + tilt.x * 0.5,
        ease(3),
      );
      mesh.rotation.x = MathUtils.lerp(mesh.rotation.x, tip + tilt.y * 0.3, ease(3));

      now.forEach((b, i) => {
        const to = SHAPES[shape][i];
        const k = ease(2.2 + ((i * 29) % 100) / 28); // some blocks are quicker than others
        let y = to.y;
        let size = to.size;
        if (shape === 0) y += Math.sin(time * 0.9 + i) * 0.22;
        if (shape === 2 && size === 0.2)
          size += 0.16 * Math.max(0, Math.sin(time * 4 - Math.abs(to.x) * 3.2)); // requests going out
        if (shape === 4)
          y += 0.7 * Math.max(0, Math.sin(time * 2 - Math.floor(i / 8) * 0.45)) ** 3;

        const away = Math.hypot(to.x - b.x, to.y - b.y, to.z - b.z);
        b.x += (to.x - b.x) * k;
        b.y += (y - b.y) * k;
        b.z += (to.z - b.z) * k;
        b.size += (size - b.size) * k;
        b.turn += ((to.turn ?? 0) - b.turn) * k;
        b.color.lerp(to.color, k);

        // blocks tumble on the way and land straight
        const tumble = shape === 0 ? i + time * 0.25 : still ? 0 : away * 0.7;
        at.position.set(b.x, b.y, b.z);
        at.rotation.set(tumble, b.turn + tumble * 0.6, 0);
        at.scale.setScalar(b.size);
        at.updateMatrix();
        mesh.setMatrixAt(i, at.matrix);
        mesh.setColorAt(i, b.color);
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor!.needsUpdate = true;
    };
  });

export default blocks;
