import {
  selectOptionDescriptionClassName,
  selectOptionLabelClassName,
  selectOptionTextClassName,
} from '@/lib/mukhda/components/bespoke/select/selectFieldStyles';

type SelectOptionTextProps = {
  label: string;
  description?: string;
};

/**
 * Label and optional description for one select option.
 * The closed control shows the label only; callers do not pass this as a slot.
 */
export function SelectOptionText({ label, description }: SelectOptionTextProps) {
  return (
    // Divs, not spans — SelectItem's last-span rule would lay the description out as a row.
    <div className={selectOptionTextClassName}>
      <div className={selectOptionLabelClassName}>{label}</div>
      {description ? <div className={selectOptionDescriptionClassName}>{description}</div> : null}
    </div>
  );
}
