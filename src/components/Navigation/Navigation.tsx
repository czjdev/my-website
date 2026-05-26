import { useEffect, useState } from 'react';
import { brandText, navLinks } from './Navigation.types';

const SCROLL_THRESHOLD = 16;

function useScrolled(threshold: number) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let scheduled = false;

    const update = () => {
      scheduled = false;
      const next = window.scrollY > threshold;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (scheduled) return;
      scheduled = true;
      rafId = requestAnimationFrame(update);
    };

    // Initialize once in case the page is loaded at a non-zero scroll
    update();

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [threshold]);

  return scrolled;
}

export function Navigation() {
  const scrolled = useScrolled(SCROLL_THRESHOLD);

  return (
    <nav
      aria-label="Primary"
      className={
        'fixed inset-x-0 top-0 z-40 h-16 border-b transition-[background-color,backdrop-filter,border-color] duration-200 ' +
        (scrolled
          ? 'border-slate-200/60 bg-white/70 backdrop-blur-md dark:border-slate-800/60 dark:bg-slate-950/70'
          : 'border-transparent bg-transparent')
      }
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#home"
          className="text-base font-semibold tracking-wider text-slate-900 transition-colors hover:text-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:text-slate-50 dark:hover:text-violet-300 sm:text-lg"
        >
          {brandText}
        </a>
        <ul className="flex items-center gap-3 sm:gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-slate-700 transition-colors hover:text-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:text-slate-300 dark:hover:text-violet-300 sm:text-base"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
