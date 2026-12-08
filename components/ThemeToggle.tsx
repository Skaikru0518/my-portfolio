'use client';
import { useTheme } from 'next-themes';

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="bar-theme"
    >
      <svg viewBox="0 0 24 24" aria-hidden>
        <mask id="moon">
          <path d="M0 0h24v24H0Z" fill="#fff" />
          <circle cx="12" cy="12" r="8" fill="#000" className="bar-bite" />
        </mask>
        <circle cx="12" cy="12" r="5" mask="url(#moon)" fill="currentColor" className="bar-sun" />
        <path
          d="M12 1.5v2.5M12 20v2.5M1.5 12h2.5M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"
          className="bar-rays"
        />
      </svg>
      <span className="sr-only">
        Switch to <span className="dark:hidden">dark</span>
        <span className="hidden dark:inline">light</span> theme
      </span>
    </button>
  );
}
