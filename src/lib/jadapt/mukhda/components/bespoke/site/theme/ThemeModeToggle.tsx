import { Moon, Sun } from 'lucide-react';

import { useTheme } from '@/lib/mukhda/components/bespoke/site/theme/ThemeProvider';
import { Button } from '@/lib/mukhda/components/shadcn/button';
import { useIsHydrated } from '@/lib/mukhda/hooks/useIsHydrated';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

function themeModeIcon(themeMode: 'dark' | 'light') {
  return themeMode === 'dark' ? <Moon className="size-6" /> : <Sun className="size-6" />;
}

/** Toggles between light and dark theme. Must render under ThemeProvider. */
export function ThemeModeToggle() {
  const isHydrated = useIsHydrated();
  const { theme, setTheme } = useTheme();
  const themeMode = theme === 'light' ? 'light' : 'dark';

  const iconClassName = cn(
    'rounded-none text-muted-foreground',
    themeMode === 'dark' && 'hover:text-foreground/90',
  );

  if (!isHydrated) {
    return (
      <Button
        type="button"
        variant="plain"
        size="icon-lg"
        aria-hidden
        disabled
        className={cn(iconClassName, 'opacity-0 disabled:opacity-0')}
      >
        {themeModeIcon(themeMode)}
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant="plain"
      size="icon-lg"
      aria-label={themeMode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={() => setTheme(themeMode === 'dark' ? 'light' : 'dark')}
      className={iconClassName}
    >
      {themeModeIcon(themeMode)}
    </Button>
  );
}
