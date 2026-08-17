'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { THEME_EVENT, setTheme, toggleTheme } from '@/lib/theme';

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onThemeChange = (event: Event) => {
      setDark((event as CustomEvent<{ dark: boolean }>).detail.dark);
    };
    window.addEventListener(THEME_EVENT, onThemeChange);

    const stored = localStorage.getItem('theme');
    const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(stored ? stored === 'dark' : preferred);

    return () => window.removeEventListener(THEME_EVENT, onThemeChange);
  }, []);

  return (
    <button className="icon-button" onClick={toggleTheme} aria-label="Toggle theme" type="button">
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
