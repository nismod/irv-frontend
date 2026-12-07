import { Eye, EyeOff } from 'lucide-react';
import type { ReactNode } from 'react';

import { ExpandableCard } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCard';

type VisibilityCardProps = {
  title: ReactNode;
  description?: ReactNode;
  /** Row below the trigger, outside the button — e.g. resource links. */
  headerLinks?: ReactNode;
  /** Non-control detail beside the eye (after `busy` / error). */
  headerAccessory?: ReactNode;
  /** Compact header spinner before `headerAccessory` and the eye. */
  busy?: boolean;
  /** Settled failure mark; suppressed while `busy`. */
  error?: boolean;
  /** Tooltip sentence when `error` is set. */
  errorDetail?: ReactNode;
  /** Non-control block under the header when open — e.g. a legend. Sits above children. */
  detail?: ReactNode;
  /** Eye on and body open when the card is visible. */
  visible: boolean;
  onVisibleChange: (visible: boolean) => void;
  disabled?: boolean;
  children?: ReactNode;
};

/**
 * Expanding card that uses an eye for its open state.
 * Open shows the eye and the body. The caller owns that state.
 */
export function VisibilityCard({
  title,
  description,
  headerLinks,
  headerAccessory,
  busy,
  error,
  errorDetail,
  detail,
  visible,
  onVisibleChange,
  disabled,
  children,
}: VisibilityCardProps) {
  return (
    <ExpandableCard
      open={visible}
      onOpenChange={onVisibleChange}
      title={title}
      description={description}
      headerLinks={headerLinks}
      headerAccessory={headerAccessory}
      busy={busy}
      error={error}
      errorDetail={errorDetail}
      detail={detail}
      disabled={disabled}
      iconClosed={<EyeOff className="size-4 text-muted-foreground" />}
      iconOpen={<Eye className="size-4 text-foreground" />}
    >
      {children}
    </ExpandableCard>
  );
}
