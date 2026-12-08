'use client';
import { useEffect, useRef } from 'react';

// three.js only loads once one of these runs
const scenes = {
  sea: () => import('@/scenes/sea'),
  blocks: () => import('@/scenes/blocks'),
};

export default function Scene({
  name,
  step,
  className,
}: {
  name: keyof typeof scenes;
  step?: number;
  className: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let gone = false;
    let stop: (() => void) | undefined;
    scenes[name]().then((scene) => {
      if (!gone && canvas.current) stop = scene.default(canvas.current);
    });
    return () => {
      gone = true;
      stop?.();
    };
  }, [name]);

  return <canvas ref={canvas} data-step={step} aria-hidden className={className} />;
}
