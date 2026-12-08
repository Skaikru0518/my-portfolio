'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

const FILES = ['deployment.yaml', 'service.yaml', 'ingress.yaml', 'application.yaml'];
const STEP_MS = 1300;

const slug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'my-app';

export default function Deploy() {
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [input, setInput] = useState('my-app');
  const [name, setName] = useState('my-app');
  const [step, setStep] = useState(0); // 1 to 3 is the step running, 4 is done

  const run = (service: string) => {
    clearTimeout(timer.current);
    setName(slug(service));
    const go = (n: number) => {
      setStep(n);
      if (n < 4) timer.current = setTimeout(() => go(n + 1), STEP_MS);
    };
    go(1);
  };

  useEffect(() => {
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        run('my-app');
      },
      { threshold: 0.6 },
    );
    seen.observe(root.current!);
    return () => {
      seen.disconnect();
      clearTimeout(timer.current);
    };
  }, []);

  const steps = [
    { title: 'Create the TeamCity project', results: [name] },
    { title: 'Generate the k3s and Argo files', results: FILES },
    { title: 'Create the GitOps repo', results: [`${name}-gitops`] },
  ];

  return (
    <div ref={root} className="rounded-lg bg-panel p-6 sm:p-8">
      <form
        className="flex flex-wrap items-end gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          run(input);
        }}
      >
        <label className="min-w-0 flex-1 basis-48">
          <span className="text-muted">Name a service</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={24}
            className="mt-1 w-full rounded-md bg-page px-4 py-2.5"
          />
        </label>
        <button type="submit" className="button">
          Run
        </button>
      </form>

      <ol
        className="pipeline"
        style={{ '--done': Math.min(2, Math.max(0, step - 1)) / 2 } as CSSProperties}
      >
        {steps.map(({ title, results }, i) => {
          const state = step > i + 1 ? 'done' : step === i + 1 ? 'running' : 'waiting';
          return (
            <li key={title} data-state={state}>
              <p className="font-medium">
                {title}
                <span className="sr-only">, {state}</span>
              </p>
              <p className="mt-1 flex min-h-8 flex-wrap items-start gap-2 font-mono text-sm">
                {state !== 'waiting' &&
                  results.map((result, n) => (
                    <span
                      key={result}
                      className="chip"
                      style={{ animationDelay: `${300 + n * 180}ms` }}
                    >
                      {result}
                    </span>
                  ))}
              </p>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 text-muted">A simplified replay. Nothing is really deployed.</p>
    </div>
  );
}
