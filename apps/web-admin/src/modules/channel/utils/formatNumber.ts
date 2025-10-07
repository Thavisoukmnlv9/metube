export function formatNumber(num: number): string {
  if (num < 1000) return num.toString();

  const units = ["K", "M", "B", "T"];
  let unitIndex = -1;
  let scaled = num;

  while (scaled >= 1000 && unitIndex < units.length - 1) {
    scaled /= 1000;
    unitIndex++;
  }

  return `${scaled.toFixed(1)}${units[unitIndex]}`;
}
