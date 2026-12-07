import type { ReactNode } from 'react';

/**
 * Fixed-height host for portolano map stories. Not a production API —
 * parents in the app size the map themselves.
 */
export function StoryMapHost({
  children,
  heightPx = 420,
}: {
  children: ReactNode;
  heightPx?: number;
}) {
  return (
    <div className="relative w-full overflow-hidden" style={{ height: heightPx }}>
      {children}
    </div>
  );
}
