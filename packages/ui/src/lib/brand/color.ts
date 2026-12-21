/** A colour in OKLCH: lightness 0 to 1, chroma from 0, hue in degrees. */
export interface Oklch {
  readonly l: number;
  readonly c: number;
  readonly h: number;
}

/** Linear-light sRGB, the space luminance is measured in. Channels may leave 0 to 1 until a colour is shown. */
export type Linear = readonly [r: number, g: number, b: number];

type Triple = readonly [number, number, number];

const toLinearChannel = (v: number): number => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toGammaChannel = (v: number): number => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);

function linearToOklab([r, g, b]: Triple): Triple {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function oklabToLinear([L, a, b]: Triple): Linear {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

const toLab = ({ l, c, h }: Oklch): Triple => {
  const angle = (h * Math.PI) / 180;
  return [l, c * Math.cos(angle), c * Math.sin(angle)];
};

function fromLab([l, a, b]: Triple): Oklch {
  const c = Math.hypot(a, b);
  const h = c < 1e-4 ? 0 : (Math.atan2(b, a) * 180) / Math.PI;
  return { l, c, h: h < 0 ? h + 360 : h };
}

function hexChannels(hex: string): Triple {
  const body = normalizeHex(hex).slice(1);
  const at = (i: number): number => Number.parseInt(body.slice(i, i + 2), 16) / 255;
  return [at(0), at(2), at(4)];
}

function toHexChannels(rgb: Triple): string {
  const byte = (v: number): string =>
    Math.round(Math.min(1, Math.max(0, v)) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${byte(rgb[0])}${byte(rgb[1])}${byte(rgb[2])}`;
}

type Matrix = readonly [Triple, Triple, Triple];
const times = (m: Matrix, [a, b, c]: Triple): Linear => [
  m[0][0] * a + m[0][1] * b + m[0][2] * c,
  m[1][0] * a + m[1][1] * b + m[1][2] * c,
  m[2][0] * a + m[2][1] * b + m[2][2] * c,
];

// CSS Color 4's matrices: linear display-p3 to XYZ, XYZ (D65) to linear sRGB, and Bradford's D50 to D65.
const P3_TO_XYZ: Matrix = [
  [0.4865709486482162, 0.26566769316909306, 0.1982172852343625],
  [0.2289745640697488, 0.6917385218365064, 0.079286914093745],
  [0, 0.04511338185890264, 1.043944368900976],
];
const XYZ_TO_SRGB: Matrix = [
  [3.2409699419045226, -1.537383177570094, -0.4986107602930034],
  [-0.9692436362808796, 1.8759675015077202, 0.04155505740717559],
  [0.05563007969699366, -0.20397695888897652, 1.0569715142428786],
];
const D50_TO_D65: Matrix = [
  [0.955473421488075, -0.02309845494876471, 0.06325924320057072],
  [-0.0283697093338637, 1.0099953980813041, 0.021041441191917323],
  [0.012314014864481998, -0.020507649298898964, 1.330365926242124],
];
const D50_WHITE: Triple = [0.3457 / 0.3585, 1, (1 - 0.3457 - 0.3585) / 0.3585];

const gamma = (channels: Triple): Linear => [
  Math.sign(channels[0]) * toLinearChannel(Math.abs(channels[0])),
  Math.sign(channels[1]) * toLinearChannel(Math.abs(channels[1])),
  Math.sign(channels[2]) * toLinearChannel(Math.abs(channels[2])),
];

function labToLinear(l: number, a: number, b: number): Linear {
  const k = 24389 / 27;
  const e = 216 / 24389;
  const fy = (l + 16) / 116;
  const fx = a / 500 + fy;
  const fz = fy - b / 200;
  const x = fx ** 3 > e ? fx ** 3 : (116 * fx - 16) / k;
  const y = l > k * e ? fy ** 3 : l / k;
  const z = fz ** 3 > e ? fz ** 3 : (116 * fz - 16) / k;
  return times(XYZ_TO_SRGB, times(D50_TO_D65, [x * D50_WHITE[0], y, z * D50_WHITE[2]]));
}

function hslToRgb(h: number, s: number, l: number): Triple {
  const f = (n: number): number => {
    const k = (n + h / 30) % 12;
    return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0), f(8), f(4)];
}

const READS = 'Use #rrggbb, rgb(), hsl(), hwb(), lab(), lch(), oklab(), oklch() or color().';

/** A number, or a percentage of `whole`; `none` is 0, as CSS reads it. */
function amount(token: string, whole: number, input: string): number {
  if (token === 'none') return 0;
  const value = token.endsWith('%') ? (Number(token.slice(0, -1)) / 100) * whole : Number(token);
  if (!Number.isFinite(value)) throw new Error(`Crumza cannot read the colour "${input}". ${READS}`);
  return value;
}

/** An angle in degrees: a bare number, or deg, grad, rad or turn. */
function hue(token: string, input: string): number {
  if (token === 'none') return 0;
  const unit = /^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(deg|grad|rad|turn)?$/.exec(token);
  if (!unit) throw new Error(`Crumza cannot read the colour "${input}". ${READS}`);
  const degrees = { deg: 1, grad: 0.9, rad: 180 / Math.PI, turn: 360 }[unit[2] ?? 'deg'] ?? 1;
  return Number(unit[1]) * degrees;
}

/**
 * Reads a colour the way CSS writes it: #rgb, #rrggbb (also with an opaque alpha), rgb(), hsl(), hwb(), lab(),
 * lch(), oklab(), oklch(), and color() in srgb, srgb-linear, display-p3, xyz, xyz-d65 or xyz-d50, in modern or
 * comma syntax. Gives linear-light sRGB, which may leave 0 to 1 for a colour outside sRGB. Brand colours are opaque:
 * an alpha below 1 is refused.
 */
export function parseLinear(input: string): Linear {
  const value = input.trim().toLowerCase();
  const hex = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(value)?.[1];
  if (hex) {
    const long = hex.length <= 4 ? [...hex].map((digit) => digit + digit).join('') : hex;
    if (long.length === 8 && long.slice(6) !== 'ff')
      throw new Error(`Crumza brand colours must be opaque: "${input}".`);
    return hexToLinear(`#${long.slice(0, 6)}`);
  }
  const call = /^([a-z][a-z0-9-]*)\(\s*([^()]*?)\s*\)$/.exec(value);
  if (!call) throw new Error(`Crumza cannot read the colour "${input}". ${READS}`);
  const [, name = '', body = ''] = call;
  const [main = '', slash, ...extra] = body.split('/');
  const tokens = main.split(/[\s,]+/).filter(Boolean);
  const space = name === 'color' ? tokens.shift() : undefined;
  const alpha = slash?.trim() ?? (tokens.length === 4 && main.includes(',') ? tokens.pop() : undefined);
  if (extra.length > 0 || tokens.length !== 3) throw new Error(`Crumza cannot read the colour "${input}". ${READS}`);
  if (alpha !== undefined && amount(alpha, 1, input) < 1) {
    throw new Error(`Crumza brand colours must be opaque: "${input}".`);
  }
  const [a = '', b = '', c = ''] = tokens;
  switch (name) {
    case 'rgb':
    case 'rgba':
      return gamma([amount(a, 255, input) / 255, amount(b, 255, input) / 255, amount(c, 255, input) / 255]);
    case 'hsl':
    case 'hsla':
      return gamma(hslToRgb(hue(a, input), amount(b, 100, input) / 100, amount(c, 100, input) / 100));
    case 'hwb': {
      const white = amount(b, 100, input) / 100;
      const black = amount(c, 100, input) / 100;
      if (white + black >= 1) {
        const grey = white / (white + black);
        return gamma([grey, grey, grey]);
      }
      const pure = hslToRgb(hue(a, input), 1, 0.5);
      const tint = (v: number): number => v * (1 - white - black) + white;
      return gamma([tint(pure[0]), tint(pure[1]), tint(pure[2])]);
    }
    case 'lab':
      return labToLinear(amount(a, 100, input), amount(b, 125, input), amount(c, 125, input));
    case 'lch': {
      const angle = (hue(c, input) * Math.PI) / 180;
      const chroma = amount(b, 150, input);
      return labToLinear(amount(a, 100, input), chroma * Math.cos(angle), chroma * Math.sin(angle));
    }
    case 'oklab':
      return oklabToLinear([amount(a, 1, input), amount(b, 0.4, input), amount(c, 0.4, input)]);
    case 'oklch':
      return oklchToLinear({ l: amount(a, 1, input), c: amount(b, 0.4, input), h: hue(c, input) });
    case 'color': {
      const channels: Triple = [amount(a, 1, input), amount(b, 1, input), amount(c, 1, input)];
      if (space === 'srgb') return gamma(channels);
      if (space === 'srgb-linear') return channels;
      if (space === 'display-p3') return times(XYZ_TO_SRGB, times(P3_TO_XYZ, gamma(channels)));
      if (space === 'xyz' || space === 'xyz-d65') return times(XYZ_TO_SRGB, channels);
      if (space === 'xyz-d50') return times(XYZ_TO_SRGB, times(D50_TO_D65, channels));
      break;
    }
  }
  throw new Error(`Crumza cannot read the colour "${input}". ${READS}`);
}

/**
 * Any colour `parseLinear` reads, as lowercase #rrggbb: what the brand recipe runs on, in the stylesheet and in
 * script alike. A colour outside sRGB is clipped to it, channel by channel.
 */
export function normalizeHex(input: string): string {
  const value = input.trim().toLowerCase();
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(value);
  if (short) return `#${short[1]}${short[1]}${short[2]}${short[2]}${short[3]}${short[3]}`;
  if (/^#[0-9a-f]{6}$/.test(value)) return value;
  return linearToHex(parseLinear(value));
}

export const hexToLinear = (hex: string): Linear => {
  const [r, g, b] = hexChannels(hex);
  return [toLinearChannel(r), toLinearChannel(g), toLinearChannel(b)];
};

/** The colour as a screen shows it: each channel clipped to the sRGB range and rounded to a byte. */
export const linearToHex = ([r, g, b]: Linear): string =>
  toHexChannels([toGammaChannel(r), toGammaChannel(g), toGammaChannel(b)]);

export const oklchToLinear = (color: Oklch): Linear => oklabToLinear(toLab(color));
export const linearToOklch = (color: Linear): Oklch => fromLab(linearToOklab(color));

/** `color-mix(in oklab, a, b weight)` for opaque colours, with weight from 0 to 1. */
export function mixOklab(a: Linear, b: Linear, weight: number): Linear {
  const x = linearToOklab(a);
  const y = linearToOklab(b);
  return oklabToLinear([x[0] + (y[0] - x[0]) * weight, x[1] + (y[1] - x[1]) * weight, x[2] + (y[2] - x[2]) * weight]);
}

export const parseColor = (input: string): Oklch => linearToOklch(hexToLinear(input));

/**
 * Relative luminance of linear-light sRGB: WCAG 2's, with the exact weights CSS uses for the y of xyz-d65 rather than
 * WCAG's rounded ones, so the script and the stylesheet put every colour on the same side of a label threshold.
 */
export const luma = ([r, g, b]: Linear): number =>
  0.21263900587151027 * r + 0.715168678767756 * g + 0.07219231536073371 * b;

export const luminance = (hex: string): number => luma(hexToLinear(hex));

/** WCAG 2 contrast ratio, 1 to 21, unrounded: a pair just under a threshold fails it. */
export function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Distance in OKLab, about 0.02 for a just-visible difference. */
export function distance(a: string, b: string): number {
  const x = linearToOklab(hexToLinear(a));
  const y = linearToOklab(hexToLinear(b));
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
}
