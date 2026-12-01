export type SelectOption<T extends string = string> = {
  value: T;
  label: string;
  /** Second line in the open list. The closed control shows `label` only. */
  description?: string;
  disabled?: boolean;
};

export type SelectOptionGroup<T extends string = string> = {
  label?: string;
  options: SelectOption<T>[];
};
