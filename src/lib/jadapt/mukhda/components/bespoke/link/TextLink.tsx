import { ArrowRight, ArrowUpRight, ExternalLink, type LucideIcon } from 'lucide-react';
import { createElement, Fragment, type ReactNode } from 'react';

import { AppLink as Link } from '@/lib/mukhda/components/bespoke/link/AppLink';
import {
  textLinkClassName,
  textLinkIconClassName,
  type TextLinkFlow,
  type TextLinkPresentation,
} from '@/lib/mukhda/components/bespoke/link/textLinkStyles';

type TextLinkShared = {
  children: ReactNode;
  /**
   * Replaces the default mark.
   * On `flow="inline"`, also the only way to add a mark to an internal link.
   */
  icon?: LucideIcon;
  /**
   * Type density for `flow="row"`. Ignored for `flow="inline"`, which
   * inherits the surrounding text. `default` = dense UI; `reading` = article
   * / docs prose (`readingProseBodyType`).
   */
  presentation?: TextLinkPresentation;
  /**
   * `row` is a flex row with a leading icon. `inline` is a word in a sentence
   * and inherits size and colour. An inline external link still draws the
   * boxed mark, aligned to the text. An inline `openInNewTab` link does not
   * draw the diagonal mark.
   */
  flow?: TextLinkFlow;
  /**
   * Line under an `inline` link. Off by default. A row ignores it.
   * Use it when the sentence has no icon to mark the link.
   */
  underline?: boolean;
  /** Merged onto the root control after the flow styles. */
  className?: string;
  /** Merged onto the icon after its flow size. */
  iconClassName?: string;
};

type TextLinkActionBase = {
  href?: undefined;
  variant?: undefined;
  openInNewTab?: undefined;
  /** Accessible name when the visible label is not enough. */
  ariaLabel?: string;
};

/** Button chrome — `href` is not allowed. */
type TextLinkActionProps =
  | (TextLinkActionBase & {
      onClick: () => void;
      /** Unavailable control. Renders a button, not an anchor. */
      disabled?: boolean;
    })
  | (TextLinkActionBase & {
      onClick?: undefined;
      /** Unavailable control. Renders a button, not an anchor. */
      disabled: true;
    });

export type TextLinkProps = TextLinkShared &
  (
    | {
        href: string;
        /** Off-site URLs use `external`. */
        variant?: 'internal';
        /**
         * Same-app route in a new tab. A `row` draws the diagonal mark.
         * An `inline` link does not. Pass `underline` when the words need a line.
         */
        openInNewTab?: boolean;
        /** Called when the link is activated. The href still navigates. */
        onClick?: () => void;
      }
    | {
        href: string;
        /** Off-site URLs use `external`. Opens in a new tab. */
        variant: 'external';
        /** Called when the link is activated. The href still navigates. */
        onClick?: () => void;
      }
    | TextLinkActionProps
  );

function resolveIcon(
  icon: LucideIcon | undefined,
  flow: TextLinkFlow,
  variant: 'internal' | 'external' | undefined,
  openInNewTab: boolean | undefined,
): LucideIcon | null {
  if (icon) {
    return icon;
  }
  if (flow === 'inline') {
    // A sentence has no room for the row arrow. The boxed mark still tells
    // an off-site link apart from the surrounding words.
    return variant === 'external' ? ExternalLink : null;
  }
  if (variant === 'external') {
    return ExternalLink;
  }
  if (openInNewTab) {
    return ArrowUpRight;
  }
  return ArrowRight;
}

/**
 * Text link. `flow="row"` is a standalone control with a leading icon.
 * `flow="inline"` is a word in a sentence and inherits the surrounding type.
 * Pass `href` for a route or URL, `onClick` for a button, or `disabled` with no `href`.
 * Same-tab routes use a right arrow; same-app new tabs use a diagonal arrow;
 * off-site `external` uses the boxed external mark. An inline new-tab route
 * keeps the new tab and drops the diagonal mark.
 * Disabled uses cursor-not-allowed; focus uses a visible ring on the control.
 */
export function TextLink(props: TextLinkProps) {
  const presentation = props.presentation ?? 'default';
  const flow = props.flow ?? 'row';
  const rootClassName = textLinkClassName({
    presentation,
    flow,
    underline: props.underline,
    className: props.className,
  });
  const icon = resolveIcon(
    props.icon,
    flow,
    props.href != null ? props.variant : undefined,
    props.href != null && props.variant !== 'external' ? props.openInNewTab : undefined,
  );
  // Lucide icons are components; createElement avoids a render-time JSX tag.
  const mark =
    icon == null
      ? null
      : createElement(icon, {
          className: textLinkIconClassName({
            presentation,
            flow,
            className: props.iconClassName,
          }),
        });
  const words = flow === 'inline' ? props.children : <span>{props.children}</span>;
  // No JSX whitespace between the icon and the label. A newline there becomes a word space.
  const label = createElement(Fragment, null, mark, words);

  if (props.href == null) {
    // Narrow the action union; `href == null` alone is not enough for TS here.
    const action = props as TextLinkShared & TextLinkActionProps;
    return (
      <button
        type="button"
        onClick={action.onClick}
        disabled={action.disabled}
        className={rootClassName}
        aria-label={action.ariaLabel}
      >
        {label}
      </button>
    );
  }

  if (props.variant === 'external') {
    return (
      <a
        href={props.href}
        target="_blank"
        rel="noreferrer noopener"
        className={rootClassName}
        onClick={props.onClick}
      >
        {label}
      </a>
    );
  }

  return (
    <Link
      href={props.href}
      target={props.openInNewTab ? '_blank' : undefined}
      rel={props.openInNewTab ? 'noreferrer noopener' : undefined}
      className={rootClassName}
      onClick={props.onClick}
    >
      {label}
    </Link>
  );
}
