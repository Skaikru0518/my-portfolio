'use client';
import { useState } from 'react';

// The choices create-vandslab-app offers for a monorepo, and files only that choice brings.
const FRONTENDS = {
  'Next.js 16': 'next.config.ts',
  'Vite + React': 'index.html',
  'Nuxt 4': 'nuxt.config.ts',
};
const BACKENDS = {
  'Express + Prisma': ['prisma.config.ts', 'src/server.ts'],
  'NestJS + TypeORM': ['nest-cli.json', 'src/main.ts'],
  'NestJS + Prisma': ['nest-cli.json', 'prisma.config.ts'],
};
const frontends = Object.keys(FRONTENDS) as (keyof typeof FRONTENDS)[];
const backends = Object.keys(BACKENDS) as (keyof typeof BACKENDS)[];

const Choice = <T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: T[];
  value: T;
  onChange: (option: T) => void;
}) => (
  <fieldset className="mt-5">
    <legend className="text-muted">{legend}</legend>
    <div className="mt-1.5 flex flex-wrap gap-2">
      {options.map((option) => (
        <label key={option} className="pick">
          <input
            type="radio"
            name={legend}
            checked={option === value}
            onChange={() => onChange(option)}
            className="sr-only"
          />
          {option}
        </label>
      ))}
    </div>
  </fieldset>
);

export default function Scaffold() {
  const [frontend, setFrontend] = useState(frontends[0]);
  const [backend, setBackend] = useState(backends[0]);
  const [first, second] = BACKENDS[backend];
  // a new key makes the changed names pop in again
  const fresh = (choice: string, file: string) => (
    <span key={choice + file} className="fresh">
      {file}
    </span>
  );

  return (
    <div className="min-w-0 rounded-lg bg-panel p-6 sm:p-8">
      <p className="font-mono text-sm">
        <span className="text-accent select-none">$ </span>
        pnpx create-vandslab-app@latest my-app
      </p>
      <Choice
        legend="Frontend"
        options={frontends}
        value={frontend}
        onChange={setFrontend}
      />
      <Choice legend="Backend" options={backends} value={backend} onChange={setBackend} />
      <pre
        aria-label="Files it creates"
        className="mt-6 overflow-x-auto rounded-md bg-page p-5 font-mono text-sm leading-relaxed"
      >
        my-app{'\n'}
        ├─ apps{'\n'}
        │  ├─ web{'\n'}
        │  │  ├─ {fresh(frontend, FRONTENDS[frontend])}{'\n'}
        │  │  └─ Dockerfile{'\n'}
        │  └─ backend{'\n'}
        │     ├─ {fresh(backend, first)}{'\n'}
        │     ├─ {fresh(backend, second)}{'\n'}
        │     └─ Dockerfile{'\n'}
        ├─ packages{'\n'}
        ├─ turbo.json{'\n'}
        └─ pnpm-workspace.yaml
      </pre>
    </div>
  );
}
