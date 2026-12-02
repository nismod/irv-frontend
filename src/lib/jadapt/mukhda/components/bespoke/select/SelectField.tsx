import { useId, type ReactNode } from 'react';

import type { FieldInfoProps } from '@/lib/mukhda/components/bespoke/field/fieldInfo';
import { LabeledField } from '@/lib/mukhda/components/bespoke/field/LabeledField';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/lib/mukhda/components/shadcn/select';
import { typeGroupLabelClassName } from '@/lib/mukhda/utils/typography/typeClassName';

import { selectItemFieldClassName, selectTriggerFieldClassName } from './selectFieldStyles';
import type { SelectOption, SelectOptionGroup } from './selectOption';
import { SelectOptionText } from './selectOptionText';

type SelectFieldBaseProps<T extends string> = FieldInfoProps & {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  invalid?: boolean;
  value: T;
  onValueChange: (value: T) => void;
  placeholder?: string;
  id?: string;
};

type SelectFieldProps<T extends string> = SelectFieldBaseProps<T> &
  (
    | { options: SelectOption<T>[]; groups?: never }
    | { groups: SelectOptionGroup<T>[]; options?: never }
  );

/** Labeled single-select field — composes shadcn Select inside LabeledField. */
export function SelectField<T extends string>({
  label,
  info,
  infoLayout,
  description,
  error,
  invalid,
  srLabel,
  value,
  onValueChange,
  placeholder,
  id,
  options,
  groups,
}: SelectFieldProps<T>) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const isInvalid = invalid || Boolean(error) || undefined;
  const flatOptions = groups ? groups.flatMap((group) => group.options) : options;
  // Closed value uses this label map. The description stays in the open list only.
  const items = flatOptions?.map((option) => ({
    value: option.value,
    label: option.label,
  }));

  const renderOption = (option: SelectOption<T>) => (
    <SelectItem
      key={option.value}
      value={option.value}
      disabled={option.disabled}
      className={selectItemFieldClassName}
    >
      <SelectOptionText label={option.label} description={option.description} />
    </SelectItem>
  );

  return (
    <LabeledField
      label={label}
      info={info}
      infoLayout={infoLayout}
      description={description}
      error={error}
      invalid={isInvalid}
      srLabel={srLabel}
      htmlFor={selectId}
    >
      <Select
        items={items}
        value={value}
        onValueChange={(next) => {
          if (next != null) {
            onValueChange(next as T);
          }
        }}
      >
        <SelectTrigger
          id={selectId}
          aria-invalid={isInvalid}
          className={selectTriggerFieldClassName}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="w-(--anchor-width)">
          {groups
            ? groups.map((group, groupIndex) => (
                <SelectGroup key={group.label ?? groupIndex}>
                  {group.label ? (
                    <SelectLabel className={typeGroupLabelClassName}>{group.label}</SelectLabel>
                  ) : null}
                  {group.options.map((option) => renderOption(option))}
                </SelectGroup>
              ))
            : options?.map((option) => renderOption(option))}
        </SelectContent>
      </Select>
    </LabeledField>
  );
}
