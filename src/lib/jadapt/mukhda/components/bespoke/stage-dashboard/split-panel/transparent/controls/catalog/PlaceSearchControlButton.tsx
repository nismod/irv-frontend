import { Search } from 'lucide-react';
import { useRef, useState, type ReactNode } from 'react';

import { Input } from '@/lib/mukhda/components/shadcn/input';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';
import { typeClassName } from '@/lib/mukhda/utils/typography/typeClassName';

import './placeSearchInput.css';

import {
  ControlPopover,
  controlPopoverBodyClassName,
  ControlPopoverContent,
} from '../generic/ControlPopover';
import { ControlPopoverGlanceTrigger } from '../generic/ControlPopoverGlanceTrigger';

export type PlaceSearchControlResult = {
  id: string;
  label: ReactNode;
};

export type PlaceSearchControlButtonProps = {
  query: string;
  onQueryChange: (query: string) => void;
  results: PlaceSearchControlResult[];
  onSelect: (result: PlaceSearchControlResult) => void;
  isLoading?: boolean;
  error?: ReactNode;
  placeholder?: string;
  emptyMessage?: ReactNode;
  triggerAriaLabel?: string;
  /** Initial open for uncontrolled popover — snapshots only, not session state. */
  defaultOpen?: boolean;
};

/**
 * Presentational stage-toolbar place-search popover.
 * Not a geocoder — callers supply query/results; pawehe wraps this for product stages.
 * Popover open is internal; focuses the input on open.
 */
export function PlaceSearchControlButton({
  query,
  onQueryChange,
  results,
  onSelect,
  isLoading = false,
  error,
  placeholder = 'Search places…',
  emptyMessage = 'No places found.',
  triggerAriaLabel = 'Search places',
  defaultOpen,
}: PlaceSearchControlButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const trimmedQuery = query.trim();
  const showEmpty = !isLoading && !error && trimmedQuery.length > 0 && results.length === 0;
  const showResults = !isLoading && !error && results.length > 0;
  const hasExpandedBody = isLoading || Boolean(error) || showEmpty || showResults;
  // Ephemeral only — suppress glance tip while the popover is open.
  const [popoverOpen, setPopoverOpen] = useState(Boolean(defaultOpen));

  return (
    <ControlPopover
      defaultOpen={defaultOpen}
      onOpenChange={(nextOpen) => {
        setPopoverOpen(nextOpen);
        if (nextOpen) {
          requestAnimationFrame(() => inputRef.current?.focus());
        }
      }}
    >
      <ControlPopoverGlanceTrigger label={triggerAriaLabel} disabled={popoverOpen}>
        <Search />
      </ControlPopoverGlanceTrigger>
      <ControlPopoverContent className={cn('w-72', controlPopoverBodyClassName)}>
        <Input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={placeholder}
          aria-label={triggerAriaLabel}
          autoComplete="off"
          className="place-search-input focus-visible:border-ring/60 focus-visible:ring-1 focus-visible:ring-ring/25"
        />
        {hasExpandedBody ? (
          <div className="mt-2 max-h-52 overflow-y-auto">
            {isLoading ? (
              <p className={cn('px-1 py-2', typeClassName({ step: 'meta', emphasis: 'muted' }))}>
                Searching…
              </p>
            ) : null}
            {!isLoading && error ? (
              <p className={cn('px-1 py-2 text-destructive', typeClassName({ step: 'meta' }))}>
                {error}
              </p>
            ) : null}
            {showEmpty ? (
              <p className={cn('px-1 py-2', typeClassName({ step: 'meta', emphasis: 'muted' }))}>
                {emptyMessage}
              </p>
            ) : null}
            {showResults ? (
              <ul className="flex flex-col gap-0.5">
                {results.map((result) => (
                  <li key={result.id}>
                    <button
                      type="button"
                      className={cn(
                        typeClassName({ step: 'body' }),
                        'w-full cursor-pointer rounded-md px-2 py-1.5 text-left transition-colors',
                        'bg-(--muk-stage-control-panel-bg) hover:bg-(--muk-field-surface-hover-bg)',
                      )}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => onSelect(result)}
                    >
                      {result.label}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </ControlPopoverContent>
    </ControlPopover>
  );
}
