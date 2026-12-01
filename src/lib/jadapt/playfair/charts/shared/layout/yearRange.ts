export function isYearInInclusiveRange(year: number, range: [number, number]): boolean {
  return year >= range[0] && year <= range[1];
}
