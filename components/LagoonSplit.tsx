'use client';
import { useState, type CSSProperties } from 'react';

// [token, text], split the way VS Code splits it. 1 to 3 are the coloured bracket pairs.
const CODE: [string, string][] = [
  ['c', '// what a round of coffee costs\n'],
  ['k', 'const '],
  ['f', 'round'],
  ['o', ' = '],
  ['1', '('],
  ['a', 'people'],
  ['o', ', '],
  ['a', 'price'],
  ['1', ')'],
  ['w', ' => '],
  ['1', '{\n'],
  ['k', '  const '],
  ['v', 'drinkers'],
  ['o', ' = '],
  ['a', 'people'],
  ['o', '.'],
  ['f', 'filter'],
  ['2', '(\n    '],
  ['3', '('],
  ['a', 'person'],
  ['3', ')'],
  ['w', ' => '],
  ['a', 'person'],
  ['o', '.'],
  ['p', 'mood'],
  ['o', ' === '],
  ['s', "'sleepy'"],
  ['o', ',\n  '],
  ['2', ')'],
  ['o', ';\n'],
  ['k', '  return '],
  ['v', 'drinkers'],
  ['o', '.'],
  ['p', 'length'],
  ['o', ' * '],
  ['a', 'price'],
  ['o', ' * '],
  ['n', '1.1'],
  ['o', ';\n'],
  ['1', '}'],
  ['o', ';'],
];

const Code = ({ className }: { className: string }) => (
  <pre className={`lagoon ${className}`}>
    <code>
      {CODE.map(([token, text], i) => (
        <span key={i} className={`tk-${token}`}>
          {text}
        </span>
      ))}
    </code>
  </pre>
);

export default function LagoonSplit() {
  const [split, setSplit] = useState(30);
  return (
    <div className="split" style={{ '--split': `${split}%` } as CSSProperties}>
      <Code className="lagoon-light" />
      <div aria-hidden className="split-over">
        <Code className="lagoon-dark" />
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(e) => setSplit(+e.target.value)}
        aria-label="Compare Lagoon Dark and Lagoon Light"
      />
      <span aria-hidden className="split-handle" />
    </div>
  );
}
