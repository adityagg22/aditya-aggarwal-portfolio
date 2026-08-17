'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const nextDark = stored ? stored === 'dark' : preferred;
    document.documentElement.classList.toggle('dark', nextDark);
    // One-time sync from localStorage/system preference on mount; there is no
    // external subscription to attach here, so a direct setState is intended.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(nextDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <button className="icon-button" onClick={toggle} aria-label="Toggle theme" type="button">
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
