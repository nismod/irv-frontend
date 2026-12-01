import { ArrowRight, ArrowUpRight, ExternalLink, type LucideIcon } from 'lucide-react';
import { createElement, type ReactNode } from 'react';

import { AppLink as Link } from '@/lib/mukhda/components/bespoke/link/AppLink';
import {
  textLinkClassName,
  textLinkIconClassName,
  type TextLinkPresentation,
} from '@/lib/mukhda/components/bespoke/link/textLinkStyles';

type TextLinkShared = {
  children: ReactNode;
  /** Replaces the default mark for this mode. */
  icon?: LucideIcon;
  /**
   * Type density. `default` = dense UI; `reading` = docs / Process prose
   * (`siteProseBodyType`). Prefer `presentation` over type overrides in
   * `className`.
   */
  presentation?: TextLinkPresentation;
  /** Merged onto the root control after presentation styles. */
  className?: string;
  /** Merged onto the leading icon after presentation size. */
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
        /** Same-app route in a new tab. Uses the diagonal mark. */
        openInNewTab?: boolean;
        onClick?: undefined;
      }
    | {
        href: string;
        /** Off-site URLs use `external`. */
        variant: 'external';
        onClick?: undefined;
      }
    | TextLinkActionProps
  );

function resolveIcon(
  icon: LucideIcon | undefined,
  variant: 'internal' | 'external' | undefined,
  openInNewTab: boolean | undefined,
): LucideIcon {
  if (icon) {
    return icon;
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
 * Inline descriptive control with a leading icon.
 * Pass `href` for a route or URL, `onClick` for a button, or `disabled` with no `href`.
 * Same-tab routes use a right arrow; same-app new tabs use a diagonal arrow;
 * off-site `external` uses the boxed external mark.
 * Mukhda: disabled uses cursor-not-allowed; focus uses `siteFocusRingClassName`.
 */
export function TextLink(props: TextLinkProps) {
  const presentation = props.presentation ?? 'default';
  const rootClassName = textLinkClassName(presentation, props.className);
  const icon = resolveIcon(
    props.icon,
    props.href != null ? props.variant : undefined,
    props.href != null && props.variant !== 'external' ? props.openInNewTab : undefined,
  );
  // Lucide icons are components; createElement avoids a render-time JSX tag.
  const mark = createElement(icon, {
    className: textLinkIconClassName(presentation, props.iconClassName),
  });
  const label = (
    <>
      {mark}
      <span>{props.children}</span>
    </>
  );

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
      <a href={props.href} target="_blank" rel="noreferrer noopener" className={rootClassName}>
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
    >
      {label}
    </Link>
  );
}
