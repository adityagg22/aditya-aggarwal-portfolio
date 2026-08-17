export const THEME_EVENT = 'themechange';

export function isDark() {
  return document.documentElement.classList.contains('dark');
}

/**
 * Applies the theme and announces it, so every control that displays theme
 * state (the header toggle, the command palette) stays in sync no matter
 * which one the change came from.
 */
export function setTheme(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark);
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: { dark } }));
}

export function toggleTheme() {
  setTheme(!isDark());
}
