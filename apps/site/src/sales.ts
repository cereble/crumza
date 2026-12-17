/** All ranges are sampled on the same grid so the curve can change shape in place. */
export function heights(values: number[]): number[] {
  const min = Math.min(...values);
  const max = Math.max(...values);
  return Array.from({ length: 61 }, (_, i) => {
    const position = (i / 60) * (values.length - 1);
    const index = Math.floor(position);
    const a = values[index] ?? 0;
    const b = values[index + 1] ?? a;
    const t = position - index;
    return 139 - (120 * (a + (b - a) * t - min)) / (max - min || 1);
  });
}

/** Place the scrubber on the same quadratic segment as the stroke, including at the rounded peaks. */
export function curveHeight(points: number[], fraction: number): number {
  const x = fraction * (points.length - 1);
  const i = Math.round(x);
  const y = points[i] ?? 0;
  const previous = points[i - 1];
  const next = points[i + 1];
  if (previous === undefined || next === undefined) return y;
  const t = x - i + 0.5;
  return y + ((previous - y) * (1 - t) ** 2 + (next - y) * t ** 2) / 2;
}

export function curve(points: number[]): string {
  let line = `M0 ${points[0]?.toFixed(1)}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1] ?? 0;
    const y = points[i] ?? prev;
    const end = i === points.length - 1;
    line += `Q${(i - 1) * 8} ${prev.toFixed(1)} ${i * 8 - (end ? 0 : 4)} ${(end ? y : (y + prev) * 0.5).toFixed(1)}`;
  }
  return line;
}
