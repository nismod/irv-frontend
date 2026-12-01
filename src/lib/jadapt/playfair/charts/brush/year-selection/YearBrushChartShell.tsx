import type { ReactNode } from 'react';

import { SegmentedControl } from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';
import type { YearSelectionMode } from '@/lib/playfair/charts/brush/shared/yearSelectionParsing';

import { YearBrushSectionHeader } from './YearBrushSectionHeader';

type YearBrushChartShellProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  info?: ReactNode;
  children: ReactNode;
  mode: YearSelectionMode;
  onModeChange: (mode: YearSelectionMode) => void;
  allowedModes?: YearSelectionMode[];
  singleModeLabel?: ReactNode;
  rangeModeLabel?: ReactNode;
  modeAriaLabel?: string;
  rangeModeDisabled?: boolean;
};

/**
 * Section shell for year brush widgets — title, info, single/range toggle, and body slot.
 */
export function YearBrushChartShell({
  title,
  subtitle,
  info,
  children,
  mode,
  onModeChange,
  allowedModes = ['single', 'range'],
  singleModeLabel = 'Single',
  rangeModeLabel = 'Range',
  modeAriaLabel = 'Year selection mode',
  rangeModeDisabled = false,
}: YearBrushChartShellProps) {
  const showModeControl = allowedModes.length > 1;
  const modeControlOptions = [
    ...(allowedModes.includes('single') ? [{ id: 'single' as const, label: singleModeLabel }] : []),
    ...(allowedModes.includes('range')
      ? [
          {
            id: 'range' as const,
            label: rangeModeLabel,
            disabled: rangeModeDisabled,
          },
        ]
      : []),
  ];
  const reserveModeControlOptions = [
    { id: 'single' as const, label: singleModeLabel },
    { id: 'range' as const, label: rangeModeLabel },
  ];

  return (
    <section
      aria-label={typeof title === 'string' ? title : 'Year selection'}
      className="flex flex-col"
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <YearBrushSectionHeader title={title} subtitle={subtitle} info={info} />
          </div>
          <div className="shrink-0">
            {showModeControl ? (
              <SegmentedControl
                value={mode}
                onValueChange={onModeChange}
                options={modeControlOptions}
                ariaLabel={modeAriaLabel}
                size="sm"
              />
            ) : (
              <div className="pointer-events-none invisible" aria-hidden>
                <SegmentedControl
                  value="range"
                  onValueChange={() => undefined}
                  options={reserveModeControlOptions}
                  ariaLabel={modeAriaLabel}
                  size="sm"
                />
              </div>
            )}
          </div>
        </div>
        <div className="min-h-0">{children}</div>
      </div>
    </section>
  );
}
