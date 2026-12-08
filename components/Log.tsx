import { path } from '@/content/projects';

// What runs from each commit down to the next one. The main branch is at x 20, the others at 80.
const MAIN = ['main', 'M20 0V100'];
const BIOLOGY = ['biology', 'M80 0V100'];
const OUT = 'M80 0C80 55 20 45 20 100'; // down the page, back to where the branch began
const MERGED = 'M20 0C20 55 80 45 80 100';
const LINES = [
  [['hobby', OUT]],
  [['biology', MERGED], MAIN],
  [BIOLOGY, MAIN],
  [BIOLOGY, MAIN],
  [['biology', OUT], MAIN],
  [],
];

export default function Log() {
  return (
    <ol reversed className="log">
      {path.map(({ branch, label, what, where, text, when }, i) => (
        <li key={what} className={`commit commit-${branch}`}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {LINES[i].map(([name, d]) => (
              <g key={name} className={`line-${name}`}>
                <path d={d} />
                <path d={d} className="line-pulse" />
              </g>
            ))}
          </svg>
          <i aria-hidden className={when === 'Now' ? 'dot dot-now' : 'dot'} />
          <div>
            <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-2xl leading-tight font-semibold tracking-tight">
              {what}{' '}
              {label && <span className="branch">{label}</span>}
            </h3>
            <p className="mt-1.5 leading-normal">
              {where && <span className="font-semibold">{where}. </span>}
              {text}
            </p>
          </div>
          <p className="commit-when">{when}</p>
        </li>
      ))}
    </ol>
  );
}
