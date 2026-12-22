export type Place = readonly [x: number, y: number];
/** A length in a path, cut to what an eye can tell. */
export const at = (value: number): string => value.toFixed(2);

/**
 * The curves between places evenly spread from left to right, as SVG path commands. Each stays between the two places
 * it joins, so the line never shows a peak or a dip that is not in the numbers.
 */
export function curves(places: readonly Place[]): string[] {
  const rise = places.slice(1).map(([, y], i) => y - (places[i]?.[1] ?? y));
  const slope = places.map((_, i) => {
    const [before = 0, after = 0] = [rise[i - 1] ?? rise[i], rise[i] ?? rise[i - 1]];
    return before * after > 0 ? (2 * before * after) / (before + after) : 0;
  });
  return places.slice(1).map(([x, y], i) => {
    const [fromX, fromY] = places[i] ?? [x, y];
    const third = (x - fromX) / 3;
    const [leave = 0, arrive = 0] = [slope[i], slope[i + 1]];
    return `C${at(fromX + third)} ${at(fromY + leave / 3)} ${at(x - third)} ${at(y - arrive / 3)} ${at(x)} ${at(y)}`;
  });
}
