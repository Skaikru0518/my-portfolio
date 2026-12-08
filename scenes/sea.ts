import {
  BoxGeometry,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Mesh,
  Plane,
  Raycaster,
  ShaderMaterial,
  Vector2,
  Vector3,
} from 'three';
import run from './run';

// A sea of columns. The wave, the swell under the pointer and the ripples all run on the GPU.
const DROPS = 4;
const TURN = 0.62;

const vertexShader = /* glsl */ `
  attribute vec3 cell; // x, z, a random number
  uniform float time;
  uniform vec2 pointer;
  uniform float swell;
  uniform vec3 drops[${DROPS}]; // x, z, when it fell
  varying float vLift;
  varying float vShade;
  varying float vRandom;
  varying vec3 vWorld;

  float lift(vec2 p) {
    float h = sin(p.x * 0.32 + time * 0.7) * 0.55
      + sin(p.y * 0.4 - time * 0.55 + p.x * 0.18) * 0.5
      + sin((p.x - p.y) * 0.75 + time * 1.1) * 0.16;
    h += swell * exp(-dot(p - pointer, p - pointer) / 7.0);
    for (int i = 0; i < ${DROPS}; i++) {
      float age = time - drops[i].z;
      float edge = distance(p, drops[i].xy) - age * 6.0;
      h += 1.7 * cos(edge * 1.3) * exp(-edge * edge * 0.18) * exp(-age * 0.8) * smoothstep(0.0, 0.6, age);
    }
    return h;
  }

  void main() {
    vLift = lift(cell.xy);
    vRandom = cell.z;
    vShade = normal.y > 0.5 ? 1.0 : mix(0.2, abs(normal.x) > 0.5 ? 0.66 : 0.42, position.y + 0.5);
    vec3 p = position * vec3(0.9, 4.0, 0.9);
    p.y += vLift - 2.0;
    p.xz += cell.xy;
    vec4 world = modelMatrix * vec4(p, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float time;
  uniform vec3 low;
  uniform vec3 high;
  uniform vec3 peak;
  uniform vec3 spark;
  uniform vec3 shade;
  varying float vLift;
  varying float vShade;
  varying float vRandom;
  varying vec3 vWorld;

  void main() {
    vec3 color = mix(low, high, smoothstep(-1.0, 1.7, vLift));
    color = mix(color, peak, smoothstep(1.5, 3.0, vLift));
    // kept away from the text on the left
    float lit = step(0.988, vRandom) * smoothstep(0.0, 3.0, vWorld.x) * smoothstep(0.3, 0.7, sin(time * 1.3 + vRandom * 4000.0));
    color = mix(color, spark, lit);
    float fade = smoothstep(-24.0, -6.0, vWorld.z) * smoothstep(34.0, 16.0, abs(vWorld.x));
    gl_FragColor = vec4(mix(shade, color, mix(vShade, 1.0, lit * 0.5)), fade);
  }
`;

const css = (name: string) => {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const n = parseInt(hex.slice(1), 16);
  return new Vector3(n >> 16, (n >> 8) & 255, n & 255).divideScalar(255);
};

const sea = (canvas: HTMLCanvasElement) =>
  run(canvas, ({ scene, camera, still, signal }) => {
    camera.position.set(0, 12, 25);
    camera.lookAt(0, 1.5, 0);

    // Far columns first, so the ones that fade out blend over what is behind them.
    const cells: number[][] = [];
    for (let x = -34; x <= 34; x++)
      for (let z = -34; z <= 34; z++) {
        const worldX = x * Math.cos(TURN) + z * Math.sin(TURN);
        const worldZ = z * Math.cos(TURN) - x * Math.sin(TURN);
        if (worldZ > -24 && worldZ < 15 && Math.abs(worldX) < 34) {
          cells.push([x, z, Math.random(), worldZ]);
        }
      }
    cells.sort((a, b) => a[3] - b[3]);

    const box = new BoxGeometry();
    const geometry = new InstancedBufferGeometry();
    geometry.index = box.index;
    geometry.attributes = box.attributes;
    geometry.instanceCount = cells.length;
    geometry.setAttribute(
      'cell',
      new InstancedBufferAttribute(
        new Float32Array(cells.flatMap((c) => c.slice(0, 3))),
        3,
      ),
    );

    const drops = Array.from({ length: DROPS }, () => new Vector3(0, 0, -99));
    const uniforms = {
      time: { value: 0 },
      pointer: { value: new Vector2(99, 99) },
      swell: { value: 0 },
      drops: { value: drops },
      low: { value: new Vector3() },
      high: { value: new Vector3() },
      peak: { value: new Vector3() },
      spark: { value: new Vector3() },
      shade: { value: new Vector3() },
    };
    const sea = new Mesh(
      geometry,
      new ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true }),
    );
    sea.rotation.y = TURN;
    sea.frustumCulled = false;
    sea.updateMatrixWorld();
    scene.add(sea);

    const paint = () => {
      for (const name of ['low', 'high', 'peak', 'shade'] as const)
        uniforms[name].value = css(`--sea-${name}`);
      uniforms.spark.value = css('--spark');
    };
    paint();
    const themed = new MutationObserver(paint);
    themed.observe(document.documentElement, { attributeFilter: ['class'] });
    signal.addEventListener('abort', () => themed.disconnect());

    const ray = new Raycaster();
    const water = new Plane(new Vector3(0, 1, 0));
    const under = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 2 - 1;
      const y = 1 - ((e.clientY - r.top) / r.height) * 2;
      ray.setFromCamera(new Vector2(x, y), camera);
      const hit = ray.ray.intersectPlane(water, new Vector3());
      return hit && sea.worldToLocal(hit);
    };
    let next = 0;

    const aim = new Vector2(99, 99);
    if (!still) {
      addEventListener(
        'pointermove',
        (e) => {
          const p = under(e);
          if (p) aim.set(p.x, p.z);
        },
        { signal },
      );
      addEventListener(
        'pointerdown',
        (e) => {
          const p = under(e);
          if (p) drops[next++ % DROPS].set(p.x, p.z, uniforms.time.value);
        },
        { signal },
      );
    }

    return (time, delta) => {
      uniforms.time.value = time;
      const pointer = uniforms.pointer.value;
      if (pointer.x === 99) pointer.copy(aim);
      pointer.lerp(aim, 1 - Math.exp(-delta * 6));
      // rises gently under the pointer the first time it moves
      if (aim.x !== 99) uniforms.swell.value += (1.8 - uniforms.swell.value) * (1 - Math.exp(-delta * 2));
    };
  });

export default sea;
