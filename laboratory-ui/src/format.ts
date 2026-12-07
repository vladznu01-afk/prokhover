export type Copy = Record<string, string>;

const numberFormat = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 2 });

export function measure(value: number, unit: string) {
  return `${numberFormat.format(value)}\u00a0${unit}`;
}
