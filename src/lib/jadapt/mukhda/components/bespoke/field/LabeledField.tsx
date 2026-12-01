import { useId, type ReactNode } from 'react';

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
} from '@/lib/mukhda/components/shadcn/field';
import { hasRenderableContent } from '@/lib/mukhda/utils/hasRenderableContent';

import { FieldLabelWithInfo } from './fieldHeaderWithInfo';
import type { FieldInfoProps } from './fieldInfo';

export type LabeledFieldChildren = ReactNode | ((labelId: string | undefined) => ReactNode);

type LabeledFieldProps = FieldInfoProps & {
  label?: ReactNode;
  /** Trailing header slot beside the label (e.g. slider value readout). */
  labelAccessory?: ReactNode;
  /** Associates the label with a native labelable control. */
  htmlFor?: string;
  description?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  /**
   * Control slot. Pass a render function when the control is not labelable
   * (`htmlFor` unavailable) — receives the shell-owned label id for
   * `aria-labelledby`.
   */
  children: LabeledFieldChildren;
};

/**
 * Vertical field shell — label, optional info, control slot, description, and error.
 * When `label` is already a composed `LabelWithInfo`, omit `info`, `infoLayout`, and `srLabel`.
 */
export function LabeledField({
  label,
  labelAccessory,
  info,
  infoLayout,
  htmlFor,
  description,
  error,
  invalid,
  srLabel,
  children,
}: LabeledFieldProps) {
  const generatedLabelId = useId();
  const isInvalid = invalid || Boolean(error) || undefined;
  const showLabel = hasRenderableContent(label);
  const showInfo = hasRenderableContent(info);
  const showAccessory = hasRenderableContent(labelAccessory);
  const showDescription = hasRenderableContent(description);
  const showError = hasRenderableContent(error);
  const labelId = showLabel && !htmlFor ? generatedLabelId : undefined;

  const resolvedChildren = typeof children === 'function' ? children(labelId) : children;

  return (
    <Field data-invalid={isInvalid}>
      <FieldLabelWithInfo
        label={label}
        info={info}
        infoLayout={infoLayout}
        labelAccessory={labelAccessory}
        htmlFor={htmlFor}
        labelId={labelId}
        srLabel={srLabel}
        showLabel={showLabel}
        showInfo={showInfo}
        showAccessory={showAccessory}
      />
      <FieldContent className="gap-2">
        {resolvedChildren}
        {showDescription ? <FieldDescription>{description}</FieldDescription> : null}
        {showError ? <FieldError>{error}</FieldError> : null}
      </FieldContent>
    </Field>
  );
}
