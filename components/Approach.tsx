'use client';
import { useEffect, useRef, useState } from 'react';
import Scene from '@/components/Scene';
import { approach } from '@/content/projects';

const RADIUS = 42; // of the loop, in percent of its box
const spot = (turn: number) => {
  const a = (turn - 0.25) * Math.PI * 2;
  return { x: 50 + RADIUS * Math.cos(a), y: 50 + RADIUS * Math.sin(a) };
};
const count = approach.length;

export default function Approach() {
  const list = useRef<HTMLOListElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const items = [...list.current!.children];
    // whichever step crosses a line a little below the middle of the window
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setStep(items.indexOf(entry.target));
      },
      { rootMargin: '-60% 0px -40% 0px' },
    );
    items.forEach((item) => seen.observe(item));
    return () => seen.disconnect();
  }, []);

  return (
    <div className="approach">
      <div className="approach-figure">
        <nav aria-label="Steps" className="loop">
          <Scene name="blocks" step={step} className="loop-scene" />
          <svg viewBox="0 0 100 100" aria-hidden>
            <circle
              cx="50"
              cy="50"
              r={RADIUS}
              pathLength={count}
              className="loop-track"
            />
            <circle
              cx="50"
              cy="50"
              r={RADIUS}
              pathLength={count}
              className="loop-done"
              strokeDasharray={`${step} ${count}`}
            />
            {approach.map(({ id }, i) => (
              <path
                key={id}
                d="M-1.1-1.5 1.1 0-1.1 1.5"
                className={i < step ? 'loop-arrow loop-arrow-done' : 'loop-arrow'}
                transform={`rotate(${((i + 0.5) / count) * 360} 50 50) translate(50 ${50 - RADIUS})`}
              />
            ))}
          </svg>
          {approach.map(({ id, label }, i) => {
            const { x, y } = spot(i / count);
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={i === step ? 'step' : undefined}
                className="loop-stop"
                style={{ left: `${x.toFixed(2)}%`, top: `${y.toFixed(2)}%` }}
              >
                {label}
              </a>
            );
          })}
        </nav>
      </div>
      <ol ref={list}>
        {approach.map(({ id, title, text, tools }) => (
          <li key={id} id={id} className="approach-step">
            <h3 className="h3">{title}</h3>
            <p className="mt-4 max-w-[42ch] text-xl leading-relaxed">{text}</p>
            {tools.length > 0 && (
              <ul className="mt-7 flex flex-wrap gap-x-2.5 gap-y-4">
                {tools.map((tool) => (
                  <li key={tool} className="cap">
                    {tool}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
