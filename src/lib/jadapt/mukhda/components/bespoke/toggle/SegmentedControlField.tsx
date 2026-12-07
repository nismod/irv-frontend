import { useId, type ReactNode } from 'react';

import type { FieldInfoProps } from '@/lib/mukhda/components/bespoke/field/fieldInfo';
import { LabeledField } from '@/lib/mukhda/components/bespoke/field/LabeledField';

import { SegmentedControl, type SegmentedControlOption } from './SegmentedControl';

type SegmentedControlFieldProps<T extends string> = FieldInfoProps & {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  options: SegmentedControlOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  ariaLabel: string;
  id?: string;
};

/** Labeled segmented control at the medium size. */
export function SegmentedControlField<T extends string>({
  label,
  info,
  infoLayout,
  description,
  error,
  invalid,
  srLabel,
  options,
  value,
  onValueChange,
  ariaLabel,
  id,
}: SegmentedControlFieldProps<T>) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const isInvalid = invalid || Boolean(error) || undefined;

  return (
    <LabeledField
      label={label}
      info={info}
      infoLayout={infoLayout}
      description={description}
      error={error}
      invalid={isInvalid}
      srLabel={srLabel}
    >
      {(labelId) => (
        <SegmentedControl
          id={controlId}
          options={options}
          value={value}
          onValueChange={onValueChange}
          ariaLabel={ariaLabel}
          ariaLabelledBy={labelId}
          invalid={isInvalid}
          size="md"
        />
      )}
    </LabeledField>
  );
}
