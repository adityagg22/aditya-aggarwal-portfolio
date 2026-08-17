'use client';

import { useEffect, useState } from 'react';

const links = [
  ['About', 'about'],
  ['Education', 'education'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Skills', 'skills'],
  ['Contact', 'contact'],
] as const;

export function NavLinks() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = links
      .map(([, id]) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    let ticking = false;

    const computeActive = () => {
      ticking = false;

      // Once scrolled to (or within a couple px of) the bottom, the trigger line
      // below can never reach a short final section — pin the last one directly.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        setActive(sections[sections.length - 1]?.id ?? '');
        return;
      }

      const trigger = window.scrollY + window.innerHeight * 0.35;
      let current = '';
      for (const section of sections) {
        if (section.offsetTop <= trigger) current = section.id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <nav aria-label="Primary navigation">
      {links.map(([label, id]) => (
        <a key={id} href={`#${id}`} className={active === id ? 'active' : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
