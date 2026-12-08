import { PerspectiveCamera, Scene, WebGLRenderer } from 'three';

export type Stage = {
  canvas: HTMLCanvasElement;
  renderer: WebGLRenderer;
  scene: Scene;
  camera: PerspectiveCamera;
  /** The visitor asked for reduced motion: time stands still. */
  still: boolean;
  /** Aborts when the scene is torn down. */
  signal: AbortSignal;
};

/** Draws a scene while its canvas is on screen. Returns the teardown. */
export default function run(
  canvas: HTMLCanvasElement,
  build: (stage: Stage) => (time: number, delta: number) => void,
) {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    return () => {}; // no WebGL: the page works without the picture
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 120);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const abort = new AbortController();
  const frame = build({ canvas, renderer, scene, camera, still, signal: abort.signal });

  let last = 0;
  const tick = (ms: number) => {
    const time = ms / 1000;
    frame(still ? 0 : time, Math.min(0.05, time - last));
    last = time;
    renderer.render(scene, camera);
  };

  const resized = new ResizeObserver(() => {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  });
  resized.observe(canvas);

  const seen = new IntersectionObserver((entries) => {
    renderer.setAnimationLoop(entries.at(-1)!.isIntersecting ? tick : null);
  });
  seen.observe(canvas);

  return () => {
    abort.abort();
    resized.disconnect();
    seen.disconnect();
    renderer.setAnimationLoop(null);
    renderer.dispose();
  };
}
