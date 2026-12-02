import { ChartViewCaptionIcon } from './ChartViewCaptionIcon';
import { RankedCaptionButton } from './RankedCaptionButton';

type CompositionMarkCaptionProps = {
  label: string;
  ariaLabel: string;
  /** True when Compare (bars) is showing. */
  pressed: boolean;
  onClick: () => void;
};

/**
 * Caption-line Share / Compare toggle. Pair with composition-mark copy.
 * Icon follows the current view (pie = Share, columns = Compare). Same chrome
 * as Mix and sort. Does not own mark state.
 */
export function CompositionMarkCaption({
  label,
  ariaLabel,
  pressed,
  onClick,
}: CompositionMarkCaptionProps) {
  return (
    <RankedCaptionButton
      label={label}
      ariaLabel={ariaLabel}
      pressed={pressed}
      onClick={onClick}
      icon={<ChartViewCaptionIcon composition={!pressed} />}
    />
  );
}
