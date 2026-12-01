import type { ReactNode } from 'react';

import { LabelWithInfo } from '@/lib/mukhda/components/bespoke/label/LabelWithInfo';
import { SurfaceTitle } from '@/lib/mukhda/components/bespoke/typography/SurfaceTitle';
import { TypeText } from '@/lib/mukhda/components/bespoke/typography/TypeText';

type YearBrushSectionHeaderProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  info?: ReactNode;
};

/** Title row for year brush widgets — surface title, optional subtitle, and info tooltip. */
export function YearBrushSectionHeader({ title, subtitle, info }: YearBrushSectionHeaderProps) {
  const srLabel = typeof title === 'string' ? `About ${title}` : undefined;
  const titleLabel =
    typeof title === 'string' ? <SurfaceTitle level="primary">{title}</SurfaceTitle> : title;

  return (
    <div className="flex flex-col gap-0.5">
      <LabelWithInfo label={titleLabel} info={info} infoLayout="inline" srLabel={srLabel} />
      {subtitle ? (
        <TypeText as="p" step="body" emphasis="muted">
          {subtitle}
        </TypeText>
      ) : null}
    </div>
  );
}
