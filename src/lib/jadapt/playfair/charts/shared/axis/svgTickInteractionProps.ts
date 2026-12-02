import type { KeyboardEvent, MouseEvent, SVGProps } from 'react';

type SvgTickInteractionInput = {
  /** Accessible name for the tick control. */
  label: string;
  /** Omit to keep the tick read-only. */
  onClick?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
};

/**
 * Keyboard and pointer props for an SVG tick `<g>` when selection is enabled.
 * Paint hover (weight / colour) is owned by the tick component or plot hover;
 * wire `onFocus` / `onBlur` when focus should drive highlight. Suppresses the
 * UA focus ring — SVG `<g>` outlines look like a gray pill on mouse click.
 */
export function svgTickInteractionProps({
  label,
  onClick,
  onFocus,
  onBlur,
}: SvgTickInteractionInput): SVGProps<SVGGElement> {
  if (!onClick) {
    return {};
  }

  return {
    className: 'cursor-pointer outline-none',
    role: 'button',
    tabIndex: 0,
    'aria-label': label,
    onClick,
    onFocus,
    onBlur,
    onMouseDown: (event: MouseEvent<SVGGElement>) => {
      // Keep keyboard Tab focus; prevent mouse click from focusing the label.
      event.preventDefault();
    },
    onKeyDown: (event: KeyboardEvent<SVGGElement>) => {
      if (event.key !== 'Enter' && event.key !== ' ') {
        return;
      }

      event.preventDefault();
      onClick();
    },
  };
}
