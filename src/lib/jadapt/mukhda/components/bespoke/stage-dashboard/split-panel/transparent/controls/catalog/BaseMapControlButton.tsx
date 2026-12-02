import { Layers } from 'lucide-react';
import { useId, useState, type ReactNode } from 'react';

import {
  SegmentedControl,
  type SegmentedControlOption,
} from '@/lib/mukhda/components/bespoke/toggle/SegmentedControl';
import { Checkbox } from '@/lib/mukhda/components/shadcn/checkbox';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

import {
  ControlPopover,
  controlPopoverBodyClassName,
  ControlPopoverContent,
  controlPopoverSeparatorClassName,
  controlPopoverStackJoinClassName,
} from '../generic/ControlPopover';
import { ControlPopoverGlanceTrigger } from '../generic/ControlPopoverGlanceTrigger';

export type BaseMapStyleOption<T extends string> = SegmentedControlOption<T>;

export type BaseMapControlButtonProps<T extends string> = {
  options: BaseMapStyleOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  segmentedAriaLabel: string;
  labelsLabel?: string;
  showLabels?: boolean;
  onShowLabelsChange?: (showLabels: boolean) => void;
  children?: ReactNode;
  triggerAriaLabel?: string;
  /** Initial open for uncontrolled popover — snapshots only, not session state. */
  defaultOpen?: boolean;
};

/**
 * Presentational stage-toolbar chrome for basemap style + labels.
 * Not a map engine — callers own values; pawehe wraps this for product stages.
 * Popover open is internal.
 */
export function BaseMapControlButton<T extends string>({
  options,
  value,
  onValueChange,
  segmentedAriaLabel,
  labelsLabel = 'Show labels',
  showLabels,
  onShowLabelsChange,
  children,
  triggerAriaLabel = 'Style options',
  defaultOpen,
}: BaseMapControlButtonProps<T>) {
  const labelsId = useId();
  const showLabelsRow = showLabels != null && onShowLabelsChange != null;
  const showExtraSlot = hasRenderableContent(children);
  // Ephemeral only — suppress glance tip while the popover is open.
  const [popoverOpen, setPopoverOpen] = useState(Boolean(defaultOpen));

  return (
    <ControlPopover defaultOpen={defaultOpen} onOpenChange={setPopoverOpen}>
      <ControlPopoverGlanceTrigger label={triggerAriaLabel} disabled={popoverOpen}>
        <Layers />
      </ControlPopoverGlanceTrigger>
      <ControlPopoverContent
        className={cn(controlPopoverBodyClassName, controlPopoverStackJoinClassName)}
      >
        <SegmentedControl
          ariaLabel={segmentedAriaLabel}
          options={options}
          value={value}
          onValueChange={onValueChange}
          size="sm"
        />
        {showLabelsRow ? (
          <label
            htmlFor={labelsId}
            className={cn(
              'mt-3 flex cursor-pointer items-center gap-2',
              typeClassName({ step: 'label' }),
            )}
          >
            <Checkbox
              id={labelsId}
              checked={showLabels}
              onCheckedChange={(checked) => onShowLabelsChange(checked === true)}
            />
            <span>{labelsLabel}</span>
          </label>
        ) : null}
        {showExtraSlot ? (
          <>
            <div
              className={controlPopoverSeparatorClassName}
              role="separator"
              aria-orientation="horizontal"
            />
            <div className="pt-3">{children}</div>
          </>
        ) : null}
      </ControlPopoverContent>
    </ControlPopover>
  );
}
