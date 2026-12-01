import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';

import { createDrawerSessionParamDef } from '@/lib/pawehe/session/drawerParam';
import { PaweheProvider } from '@/lib/pawehe/session/PaweheProvider';
import { createPaweheStore } from '@/lib/pawehe/session/paweheStore';
import { RouteSession } from '@/lib/pawehe/session/RouteSession';
import { useRouteSessionParam } from '@/lib/pawehe/session/routeSessionParamAtoms';

const STORY_SCOPE = 'pawehe-route-session-url-sync';
const DRAWER_VALUES = ['map', 'layers', 'charts'] as const;
type StoryDrawer = (typeof DRAWER_VALUES)[number];

const drawerParam = createDrawerSessionParamDef<StoryDrawer>('map', DRAWER_VALUES);

/**
 * Thin MemoryRouter proof for session↔URL mirroring.
 * Preview already wraps stories in `MemoryRouter`; set `parameters.pathname`
 * (optionally with `?drawer=`) for the initial entry.
 */
function IsolatedPaweheProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => createPaweheStore());
  return <PaweheProvider store={store}>{children}</PaweheProvider>;
}

function RouteSessionUrlSyncDemo() {
  const [searchParams] = useSearchParams();
  const [drawer, setDrawer] = useRouteSessionParam(STORY_SCOPE, drawerParam);
  const params = useMemo(() => [drawerParam], []);

  return (
    <RouteSession scope={STORY_SCOPE} params={params}>
      <div className="flex max-w-md flex-col gap-4 font-sans text-sm">
        <p className="text-muted-foreground">
          Session is source of truth; the URL is a replace-only mirror.
        </p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
          <dt className="text-muted-foreground">session drawer</dt>
          <dd className="font-mono">{drawer}</dd>
          <dt className="text-muted-foreground">URL search</dt>
          <dd className="font-mono">
            {searchParams.toString() ? `?${searchParams.toString()}` : '(empty)'}
          </dd>
        </dl>
        <div className="flex flex-wrap gap-2">
          {DRAWER_VALUES.map((value) => (
            <button
              key={value}
              type="button"
              className="rounded-md border border-border bg-background px-3 py-1.5 hover:bg-muted"
              onClick={() => setDrawer(value)}
            >
              {value}
            </button>
          ))}
        </div>
      </div>
    </RouteSession>
  );
}

function RouteSessionUrlSyncHost() {
  return (
    <IsolatedPaweheProvider>
      <RouteSessionUrlSyncDemo />
    </IsolatedPaweheProvider>
  );
}

const meta = {
  title: 'session/RouteSessionUrlSync',
  tags: ['autodocs'],
  parameters: {
    pathname: '/pawehe-url-sync',
  },
  render: () => <RouteSessionUrlSyncHost />,
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Clean URL; choosing a non-default drawer writes `?drawer=`. */
export const Default = {} satisfies Story;

/** Initial `?drawer=layers` hydrates session on mount. */
export const FromUrl = {
  parameters: {
    pathname: '/pawehe-url-sync?drawer=layers',
  },
} satisfies Story;
