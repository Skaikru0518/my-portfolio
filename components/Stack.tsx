'use client';
import { useEffect, useRef, type CSSProperties } from 'react';

// Where requests run between the layers, in percent of a layer. Kept to the edges that face the viewer.
const PULSES = [
  [5, 12],
  [8, 38],
  [4, 62],
  [10, 86],
  [26, 93],
  [45, 90],
  [66, 95],
  [86, 91],
];

const layer = (i: number) => ({ '--i': i }) as CSSProperties;

export default function Stack() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tilt = (e: PointerEvent) => {
      root.current?.style.setProperty('--px', `${e.clientX / innerWidth - 0.5}`);
      root.current?.style.setProperty('--py', `${e.clientY / innerHeight - 0.5}`);
    };
    addEventListener('pointermove', tilt);
    return () => removeEventListener('pointermove', tilt);
  }, []);

  return (
    <div className="stack-scene" aria-hidden>
      <div ref={root} className="stack">
        <div className="layer layer-pods" style={layer(0)}>
          {Array.from({ length: 24 }, (_, i) => (
            <i key={i} style={{ animationDelay: `${(i * 370) % 2900}ms` }} />
          ))}
          <b>k3s</b>
        </div>
        <div className="layer layer-rows" style={layer(1)}>
          <b>PostgreSQL</b>
        </div>
        <div className="layer layer-api" style={layer(2)}>
          <b>API</b>
        </div>
        <div className="layer layer-web" style={layer(3)}>
          <b>Web</b>
        </div>
        {PULSES.map(([x, y], i) => (
          <i
            key={i}
            className="pulse"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              animationDelay: `${-i * 0.73}s`,
              animationDirection: i % 2 ? 'reverse' : 'normal',
            }}
          />
        ))}
      </div>
    </div>
  );
}
