import React, { createContext, useCallback, useContext, useState } from 'react';
import { flushSync } from 'react-dom';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  /** Pass the pressed control so the new theme spreads outward from it. */
  toggleTheme: (origin?: HTMLElement) => void;
}

const STORAGE_KEY = 'theme';
const THEME_COLOR: Record<Theme, string> = { light: '#148B3B', dark: '#000000' };

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// index.html has already applied the saved theme by the time this runs.
const initialTheme = (): Theme =>
  typeof document !== 'undefined' && document.documentElement.classList.contains('dark') ? 'dark' : 'light';

const applyTheme = (theme: Theme) => {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked; the theme then lasts for this visit only.
  }
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  const toggleTheme = useCallback(
    (origin?: HTMLElement) => {
      const next: Theme = theme === 'dark' ? 'light' : 'dark';
      // Synchronous so a view transition captures the finished new theme.
      const commit = () => {
        applyTheme(next);
        flushSync(() => setTheme(next));
      };

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!origin || reduced || !document.startViewTransition) {
        commit();
        return;
      }

      const rect = origin.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

      document.startViewTransition(commit).ready.then(
        () => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 900, easing: 'cubic-bezier(.65,.04,.4,1)', pseudoElement: '::view-transition-new(root)' },
          );
        },
        () => {
          // Skipped (hidden tab, second press): the theme itself has still changed.
        },
      );
    },
    [theme],
  );

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
