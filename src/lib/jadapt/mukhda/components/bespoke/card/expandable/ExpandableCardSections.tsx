import { Children, Fragment, isValidElement, type ReactNode } from 'react';

import { ExpandableCardBodyDivider } from '@/lib/mukhda/components/bespoke/card/expandable/ExpandableCardBodyDivider';
import {
  expandableCardBodyDividerInsetYClassName,
  expandableCardBodySectionStackClassName,
} from '@/lib/mukhda/components/bespoke/card/expandable/expandableCardLayout';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

type ExpandableCardSectionsProps = {
  children?: ReactNode;
  className?: string;
};

type ExpandableCardSectionProps = {
  children?: ReactNode;
  className?: string;
};

function ExpandableCardSection({ children, className }: ExpandableCardSectionProps) {
  if (!hasRenderableContent(children)) {
    return null;
  }

  return <div className={cn(expandableCardBodySectionStackClassName, className)}>{children}</div>;
}

function collectSections(children: ReactNode): ReactNode[] {
  return Children.toArray(children).filter((child) => {
    if (!isValidElement(child)) {
      return hasRenderableContent(child);
    }

    if (child.type === ExpandableCardSection) {
      return hasRenderableContent((child.props as ExpandableCardSectionProps).children);
    }

    return hasRenderableContent(child);
  });
}

/** Stacks body sections inside ExpandableCard with dividers between non-empty groups. */
export function ExpandableCardSections({ children, className }: ExpandableCardSectionsProps) {
  const sections = collectSections(children);

  if (sections.length === 0) {
    return null;
  }

  if (sections.length === 1) {
    return (
      <div className={cn(expandableCardBodySectionStackClassName, className)}>{sections[0]}</div>
    );
  }

  return (
    <div className={className}>
      {sections.map((section, index) => (
        <Fragment key={index}>
          {index > 0 ? (
            <ExpandableCardBodyDivider className={expandableCardBodyDividerInsetYClassName} />
          ) : null}
          {section}
        </Fragment>
      ))}
    </div>
  );
}

ExpandableCardSections.Section = ExpandableCardSection;
