'use client';
import { useEffect, useRef, useState } from 'react';
import ThemeToggle from '@/components/ThemeToggle';

const links = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'approach', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav() {
  const list = useRef<HTMLUListElement>(null);
  const [here, setHere] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const look = () => {
      setScrolled(scrollY > 20);
      const end = scrollY + innerHeight >= root.scrollHeight - 4;
      const past = links.filter(
        ({ id }) => document.getElementById(id)!.getBoundingClientRect().top < innerHeight * 0.4,
      );
      setHere(end ? 'contact' : (past.at(-1)?.id ?? ''));
    };
    look();
    addEventListener('scroll', look, { passive: true });

    // A pinned section is not where it sits in the page (see Pin), so work out
    // where a link leads from the plain layout.
    const jump = (e: MouseEvent) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const target = link && document.getElementById(link.hash.slice(1));
      if (!target) return;
      e.preventDefault();
      root.classList.add('flat');
      target.scrollIntoView();
      root.classList.remove('flat');
      history.pushState(null, '', link.hash);
    };
    document.addEventListener('click', jump);
    return () => {
      removeEventListener('scroll', look);
      document.removeEventListener('click', jump);
    };
  }, []);

  // The line slides under the current link.
  useEffect(() => {
    const ul = list.current!;
    const slide = () => {
      const link = ul.querySelector<HTMLElement>('[aria-current]');
      if (!link) return;
      ul.style.setProperty('--x', `${link.offsetLeft}px`);
      ul.style.setProperty('--w', `${link.offsetWidth}px`);
    };
    slide();
    const sized = new ResizeObserver(slide);
    sized.observe(ul);
    return () => sized.disconnect();
  }, [here]);

  return (
    <header className="bar" data-scrolled={scrolled}>
      <div className="wrap">
        <a href="#top" className="bar-home">
          Péter<span className="max-[23rem]:sr-only">&nbsp;Dobi</span>
        </a>
        <nav aria-label="Sections">
          <ul ref={list} data-on={here !== ''}>
            {links.map(({ id, label }) => (
              <li key={id} className={id === 'approach' ? 'max-sm:hidden' : undefined}>
                <a href={`#${id}`} aria-current={id === here ? 'true' : undefined}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
