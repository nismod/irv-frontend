import { Children, Fragment, isValidElement, type ReactNode } from 'react';

/** True when `node` contains at least one renderable React child. */
export function hasRenderableContent(node: ReactNode): boolean {
  return Children.toArray(node).some((child) => {
    if (child === null || child === undefined || typeof child === 'boolean') {
      return false;
    }

    if (typeof child === 'string') {
      return child.trim().length > 0;
    }

    if (isValidElement(child) && child.type === Fragment) {
      return hasRenderableContent((child.props as { children?: ReactNode }).children);
    }

    return true;
  });
}
