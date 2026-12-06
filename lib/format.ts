export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatSqft(value: number) {
  if (value >= 100000) {
    const lakh = value / 100000;
    return `${Number.isInteger(lakh) ? lakh : lakh.toFixed(1)} lakh sq ft`;
  }
  return `${value.toLocaleString("en-IN")} sq ft`;
}

export function formatNumber(value: number) {
  return value.toLocaleString("en-IN");
}
