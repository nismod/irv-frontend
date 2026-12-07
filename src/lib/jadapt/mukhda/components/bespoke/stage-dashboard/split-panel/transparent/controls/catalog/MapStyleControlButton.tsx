import { BaseMapControlButton, type BaseMapStyleOption } from './BaseMapControlButton';

export type MapStyle = 'streets' | 'satellite';

const mapStyleOptions: BaseMapStyleOption<MapStyle>[] = [
  { id: 'streets', label: 'Map' },
  { id: 'satellite', label: 'Satellite' },
];

export type MapStyleControlButtonProps = {
  value: MapStyle;
  onValueChange: (value: MapStyle) => void;
  showLabels: boolean;
  onShowLabelsChange: (showLabels: boolean) => void;
  /** Initial open for uncontrolled popover — snapshots only. */
  defaultOpen?: boolean;
};

/**
 * Presentational stage-toolbar preset (map / satellite + labels).
 * Not a map engine — callers own values; pawehe wraps this for product stages.
 */
export function MapStyleControlButton({
  value,
  onValueChange,
  showLabels,
  onShowLabelsChange,
  defaultOpen,
}: MapStyleControlButtonProps) {
  return (
    <BaseMapControlButton
      options={mapStyleOptions}
      value={value}
      onValueChange={onValueChange}
      segmentedAriaLabel="Base style"
      showLabels={showLabels}
      onShowLabelsChange={onShowLabelsChange}
      labelsLabel="Show labels"
      triggerAriaLabel="Base style options"
      defaultOpen={defaultOpen}
    />
  );
}
