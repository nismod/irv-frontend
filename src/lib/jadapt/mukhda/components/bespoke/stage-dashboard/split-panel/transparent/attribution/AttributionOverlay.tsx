import { ChevronLeft, InfoIcon } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

import { attributionBarClassName, attributionToggleClassName } from './attributionStyles';
import type { AttributionEntry } from './attributionTypes';

type AttributionOverlayProps = {
  entries: AttributionEntry[];
  /** Initial expand state when uncontrolled. Default true. */
  defaultExpanded?: boolean;
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  className?: string;
};

/**
 * Collapsible credit bar for SlotFrame anchors (typically bottom-left).
 * Pass resolved entries from the caller — mukhda does not resolve data-source credits.
 */
export function AttributionOverlay({
  entries,
  defaultExpanded = true,
  expanded: expandedProp,
  onExpandedChange,
  className,
}: AttributionOverlayProps) {
  const [expandedState, setExpandedState] = useState(defaultExpanded);
  const isControlled = expandedProp !== undefined;
  const expanded = isControlled ? expandedProp : expandedState;

  if (entries.length === 0) {
    return null;
  }

  const toggleLabel = expanded ? 'Hide attribution' : 'Show attribution';

  const setExpanded = (next: boolean) => {
    if (!isControlled) {
      setExpandedState(next);
    }
    onExpandedChange?.(next);
  };

  return (
    <div className="min-w-0 max-w-full">
      <div
        className={cn(
          attributionBarClassName(),
          typeClassName({ step: 'meta', emphasis: 'muted' }),
          className,
        )}
      >
        <div
          className={cn(
            'flex min-w-0 flex-row items-center gap-(--muk-size-space-xs)',
            expanded && 'pr-(--muk-size-space-xs)',
          )}
        >
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-label={toggleLabel}
            aria-expanded={expanded}
            className={attributionToggleClassName()}
          >
            {expanded ? <ChevronLeft className="size-4" /> : <InfoIcon className="size-4" />}
          </button>
          {expanded ? (
            <div className="min-w-0 truncate">
              {entries.map((entry, index) => (
                <span key={`${entry.url}-${index}`}>
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={entry.detail ?? entry.label}
                    className="hover:text-primary hover:underline"
                  >
                    {entry.label}
                  </a>
                  {index < entries.length - 1 ? ' | ' : null}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
