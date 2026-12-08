'use client';
import { useEffect, useRef, useState } from 'react';

const HEX = '0123456789abcdef';

// Same noise on the server and in the browser. For show only, this is not encryption.
const noise = (text: string, seed: number) =>
  [...text].map((c, i) => HEX[(c.charCodeAt(0) * 5 + i * 7 + seed * 11) % 16]).join('');

export default function Cipher({ rows }: { rows: { label: string; value: string }[] }) {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(1);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const toggle = () => {
    setOpen(!open);
    cancelAnimationFrame(frame.current);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / 900));
      setProgress(p);
      if (p < 1) frame.current = requestAnimationFrame(tick);
    };
    setProgress(0);
    frame.current = requestAnimationFrame(tick);
  };

  return (
    <div className="rounded-lg bg-panel p-6 sm:p-8">
      <dl className="space-y-4">
        {rows.map(({ label, value }, seed) => {
          const target = open ? value : noise(value, seed);
          const settled = Math.floor(target.length * progress);
          const shown =
            target.slice(0, settled) +
            noise(value, seed + Math.floor(progress * 40)).slice(settled);
          return (
            <div key={label}>
              <dt className="text-muted">{label}</dt>
              <dd className={`font-mono break-all ${open ? '' : 'text-accent'}`}>{shown}</dd>
            </div>
          );
        })}
      </dl>
      <button type="button" onClick={toggle} className="button mt-6">
        {open ? 'Lock' : 'Unlock'}
      </button>
    </div>
  );
}
