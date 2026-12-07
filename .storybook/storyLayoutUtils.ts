export const CONTAINER_WIDTH_CLASS = {
  md: 'max-w-md',
  xl: 'max-w-xl',
  '3xl': 'max-w-3xl',
  full: 'w-full',
} as const;

export type ContainerWidth = keyof typeof CONTAINER_WIDTH_CLASS;

export const containerWidthControl = {
  control: 'select' as const,
  options: ['md', 'xl', '3xl', 'full'] satisfies ContainerWidth[],
};
