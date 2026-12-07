import { Moon, Sun } from 'lucide-react';

import { siteHeaderIconButtonClassName } from '@/lib/mukhda/components/bespoke/site/chrome/siteHeaderIconButtonClassName';
import { useTheme } from '@/lib/mukhda/components/bespoke/site/theme/ThemeProvider';
import { useIsHydrated } from '@/lib/mukhda/hooks/useIsHydrated';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

function getStateAwareIcon(themeMode: 'dark' | 'light') {
  return themeMode === 'dark' ? <Moon className="h-6 w-6" /> : <Sun className="h-6 w-6" />;
}

/** Toggles between light and dark theme. Must render under ThemeProvider. */
export function ThemeModeToggle() {
  const isHydrated = useIsHydrated();
  const { theme, setTheme } = useTheme();
  const themeMode = theme === 'light' ? 'light' : 'dark';

  if (!isHydrated) {
    return (
      <button
        type="button"
        aria-hidden
        disabled
        className={cn(siteHeaderIconButtonClassName, 'opacity-0')}
      >
        {getStateAwareIcon(themeMode)}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-label={themeMode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={() => setTheme(themeMode === 'dark' ? 'light' : 'dark')}
      className={cn(
        siteHeaderIconButtonClassName,
        themeMode === 'dark' ? 'hover:text-foreground/90' : 'hover:text-foreground',
      )}
    >
      {getStateAwareIcon(themeMode)}
    </button>
  );
}
