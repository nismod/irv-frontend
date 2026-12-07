import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';
import { cn } from '@/lib/mukhda/utils/shadcn/utils';

import type { DrawerDescriptionContent } from './drawerContentTypes';

const DRAWER_DESCRIPTION_CLASS = 'leading-normal';

/** True when drawer description content has something to render. */
export function hasDrawerDescription(
  description: DrawerDescriptionContent | undefined,
): description is DrawerDescriptionContent {
  if (description == null) {
    return false;
  }

  if (typeof description === 'string') {
    return description.trim().length > 0;
  }

  if (Array.isArray(description)) {
    return description.some((paragraph) =>
      typeof paragraph === 'string' ? paragraph.trim().length > 0 : hasRenderableContent(paragraph),
    );
  }

  return hasRenderableContent(description);
}

/** Muted supporting copy for drawer headers and sections. */
export function DrawerDescription({
  content,
  className,
}: {
  content: DrawerDescriptionContent;
  className?: string;
}) {
  if (typeof content === 'string') {
    return (
      <TypeText
        as="p"
        step="body"
        emphasis="muted"
        className={cn(DRAWER_DESCRIPTION_CLASS, className)}
      >
        {content}
      </TypeText>
    );
  }

  if (Array.isArray(content)) {
    if (content.length === 1) {
      return (
        <TypeText
          as="p"
          step="body"
          emphasis="muted"
          className={cn(DRAWER_DESCRIPTION_CLASS, className)}
        >
          {content[0]}
        </TypeText>
      );
    }

    return (
      <div className={cn('flex flex-col gap-(--muk-size-space-xs)', className)}>
        {content.map((paragraph, index) => (
          <TypeText
            key={index}
            as="p"
            step="body"
            emphasis="muted"
            className={DRAWER_DESCRIPTION_CLASS}
          >
            {paragraph}
          </TypeText>
        ))}
      </div>
    );
  }

  return <div className={className}>{content}</div>;
}
