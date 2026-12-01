import { ThemeProvider as NextThemesProvider, useTheme as useNextTheme } from 'next-themes';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { useIsHydrated } from '@/lib/mukhda/hooks/useIsHydrated';

export type Theme = 'dark' | 'light';

type ThemeContextValue = {
  theme: Theme;
  resolvedTheme: Theme;
  setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const THEMES: Theme[] = ['light', 'dark'];

function isTheme(value: string | undefined): value is Theme {
  return value === 'dark' || value === 'light';
}

type ThemeProviderProps = {
  children: ReactNode;
  /** Theme used before a stored choice exists. */
  defaultTheme?: Theme;
  /** localStorage key. Ignored when `persist` is false. */
  storageKey?: string;
  /**
   * When false, the theme stays in memory and ignores localStorage.
   * Storybook uses this so the toolbar theme is not overwritten by a saved value.
   */
  persist?: boolean;
};

/**
 * Applies the light or dark class on the document.
 * Persisted mode uses `next-themes` for storage; `persist={false}` keeps theme
 * in memory (Storybook).
 */
export function ThemeProvider({
  children,
  defaultTheme = 'light',
  storageKey = 'mukhda-theme',
  persist = true,
}: ThemeProviderProps) {
  if (!persist) {
    return <MemoryThemeProvider defaultTheme={defaultTheme}>{children}</MemoryThemeProvider>;
  }

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme={defaultTheme}
      disableTransitionOnChange
      enableSystem={false}
      storageKey={storageKey}
      themes={THEMES}
    >
      <PersistedThemeBridge defaultTheme={defaultTheme}>{children}</PersistedThemeBridge>
    </NextThemesProvider>
  );
}

function PersistedThemeBridge({
  children,
  defaultTheme,
}: {
  children: ReactNode;
  defaultTheme: Theme;
}) {
  const hydrated = useIsHydrated();
  const { resolvedTheme, setTheme } = useNextTheme();
  // next-themes may read localStorage on first paint; wait until hydrated so
  // the first paint matches the default theme.
  const theme: Theme = hydrated && isTheme(resolvedTheme) ? resolvedTheme : defaultTheme;

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      resolvedTheme: theme,
      setTheme: (next) => setTheme(next),
    }),
    [setTheme, theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** In-memory theme. next-themes has no persist-off mode that still accepts setTheme. */
function MemoryThemeProvider({
  children,
  defaultTheme,
}: {
  children: ReactNode;
  defaultTheme: Theme;
}) {
  const [theme, setTheme] = useState<Theme>(defaultTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove(...THEMES);
    root.classList.add(theme);
    root.style.colorScheme = theme;
  }, [theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      resolvedTheme: theme,
      setTheme,
    }),
    [theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** Light or dark theme from the nearest ThemeProvider. */
export function useTheme() {
  const value = useContext(ThemeContext);

  if (!value) {
    throw new Error('useTheme must be used within ThemeProvider');
  }

  return value;
}
