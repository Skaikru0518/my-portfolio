'use client';
import { useEffect, useRef, type FocusEvent, type ReactNode } from 'react';

/** Holds a section in place once its end is on screen, so the next one slides over it. */
export default function Pin({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = root.current!.firstElementChild as HTMLElement;
    const sized = new ResizeObserver(() =>
      section.style.setProperty('--h', `${section.offsetHeight}px`),
    );
    sized.observe(section);
    return () => sized.disconnect();
  }, []);

  // Tabbing back must not leave the focus under the next section.
  const onFocus = ({ target }: FocusEvent) => {
    if (!target.matches(':focus-visible')) return;
    requestAnimationFrame(() => {
      const { left, top, width, height } = target.getBoundingClientRect();
      const front = document.elementFromPoint(left + width / 2, top + height / 2);
      if (!front || root.current?.contains(front)) return;
      // without the pinning, the browser finds where the section really is
      document.documentElement.classList.add('flat');
      target.scrollIntoView({ block: 'center', behavior: 'instant' });
      document.documentElement.classList.remove('flat');
    });
  };

  return (
    <div ref={root} className="pin" onFocus={onFocus}>
      {children}
    </div>
  );
}
