/**
 * How a stat writes its number, shared by the plain HTML behaviour and the React component so the count, the markup
 * and the server all agree. Pure, so its tests run without a browser.
 */

export interface StatFormat {
  /** Written before the number, such as $. */
  readonly prefix?: string;
  /** Written after the number, such as %. */
  readonly suffix?: string;
  /** Decimal places, 0 to 20. Default: 0. */
  readonly places?: number;
  /**
   * The language to write the number in, such as `de`, or undefined for the browser's own. Null writes it plainly
   * (`48210`, `2.4`), the same on the server and in every browser, for the first render before the page's language is
   * known.
   */
  readonly locale?: string | null | undefined;
}

/** Decimal places, 0 to 20 as number formatting allows; anything else reads as whole numbers. */
export const placesOf = (asked: number): number =>
  Number.isFinite(asked) ? Math.min(20, Math.max(0, Math.trunc(asked))) : 0;

const formats = new Map<string, Intl.NumberFormat>();

function numberFormat(locale: string | undefined, places: number): Intl.NumberFormat {
  const key = `${locale ?? ''} ${places}`;
  let format = formats.get(key);
  if (!format) {
    const options = { minimumFractionDigits: places, maximumFractionDigits: places };
    try {
      format = new Intl.NumberFormat(locale, options);
    } catch {
      // A lang attribute Intl does not know, such as a typo, falls back to the browser's language.
      format = new Intl.NumberFormat(undefined, options);
    }
    formats.set(key, format);
  }
  return format;
}

/**
 * The number as the stat shows it: prefix, the number in the page's language with its places, suffix. A value that
 * rounds to zero at its places is written as zero, never -0; one that is not a finite number writes nothing, so a
 * stat never shows NaN.
 */
export function formatStat(value: number, options: StatFormat = {}): string {
  if (!Number.isFinite(value)) return '';
  const { prefix = '', suffix = '', locale } = options;
  const places = placesOf(options.places ?? 0);
  // Under half a step either side of zero rounds to zero, which then carries no sign.
  const shown = Math.abs(value) < 0.5 * 10 ** -places ? 0 : value;
  const number = locale === null ? shown.toFixed(places) : numberFormat(locale, places).format(shown);
  return `${prefix}${number}${suffix}`;
}
