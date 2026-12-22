import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { type Brand, type BrandInput, brandStyle, brokenPromises, defineBrand } from '../src/lib/brand/brand.ts';
import { contrast, hexToLinear, linearToHex, mixOklab, parseColor } from '../src/lib/brand/color.ts';
import { COLOR_NAMES, DEFAULT_INPUTS, type Mode } from '../src/lib/brand/recipe.ts';

const seeds = [
  '#245c46', // crumza green
  '#ea580c', // ember orange
  '#5f8a6c', // fern green
  '#2a78d6', // a blue white labels just miss
  '#3949ab', // indigo
  '#d2b48c', // sand
  '#facc15', // yellow
  '#84cc16', // lime
  '#00ffff', // cyan
  '#ff00ff', // magenta
  '#e11d48', // rose
  '#1e3a8a', // navy
  '#808080', // mid grey
  '#d4d4d4', // pale grey
  '#fefefe', // near white
  '#0a0a0a', // near black
  '#000000',
  '#ffffff',
];
const modes: readonly Mode[] = ['light', 'dark'];

// Sage, the default brand: its own paper and ink in both modes.
const SAGE: BrandInput = {
  primary: '#66736c',
  paper: '#fafaf9',
  ink: '#2e3431',
  danger: '#94625a',
  dark: { primary: '#b4c1ba', paper: '#1d201f', ink: '#e9ecea', danger: '#cba29d' },
};

const step = (s: readonly string[], n: number): string => {
  const value = s[n - 1];
  if (value === undefined) throw new Error(`no step ${n}`);
  return value;
};

/** The promises every scale makes, for every colour name, in a mode: the same checks defineBrand warns from. */
function guarantees(brand: Brand, mode: Mode): void {
  const page = step(brand.colors.neutral[mode], 1);
  const ink = step(brand.colors.neutral[mode], 12);
  const broken = COLOR_NAMES.flatMap((name) =>
    brokenPromises(brand.colors[name], mode, page, ink).map((promise) => `${name}: ${promise}`),
  );
  assert.deepEqual(broken, []);
}

/** fill-3, the track under an indicator, as roles.css mixes it. */
const track = (brand: Brand, mode: Mode): string =>
  linearToHex(
    mixOklab(hexToLinear(step(brand.colors.neutral[mode], 1)), hexToLinear(step(brand.colors.neutral[mode], 12)), 0.12),
  );

describe('contrast', () => {
  test('matches the WCAG 2 reference values', () => {
    assert.equal(contrast('#ffffff', '#000000'), 21);
    assert.ok(Math.abs(contrast('#777777', '#ffffff') - 4.48) < 0.01);
  });

  test('is not rounded, so a pair just under a threshold fails it', () => {
    assert.ok(contrast('#797951', '#ffffff') < 4.5);
  });
});

describe('every colour of every brand becomes a readable scale', () => {
  for (const seed of seeds) {
    const brand = defineBrand({ primary: seed });
    for (const mode of modes) {
      test(`${seed} ${mode}`, () => guarantees(brand, mode));
    }
  }

  const variants: Record<string, BrandInput> = {
    sage: SAGE,
    'own paper and ink': {
      primary: '#3949ab',
      paper: '#f8f7f4',
      ink: '#35423b',
      dark: { paper: '#141615', ink: '#e8ebe9' },
    },
    'a pale ink, deepened': { primary: '#245c46', ink: '#8a8f8c' },
    'every hue given': { primary: '#245c46', secondary: '#c2410c', accent: '#7c3aed', info: '#0891b2' },
    'dark seeds of their own': { primary: '#245c46', dark: { primary: '#7fd1ae', danger: '#ff8a80' } },
    'every hue light': {
      primary: '#facc15',
      secondary: '#00ffff',
      accent: '#84cc16',
      danger: '#fefefe',
      warning: '#d4d4d4',
      success: '#f59e0b',
      info: '#ffffff',
    },
    // Papers that break the text and outline promises as they are given, and inks at the extremes.
    'a cream paper': { primary: '#245c46', paper: '#efe9dc' },
    'a grey paper': { primary: '#245c46', paper: '#dddddd' },
    'a light dark paper': { primary: '#245c46', dark: { paper: '#333333' } },
    'black ink on a cream paper': { primary: '#facc15', paper: '#f5f0e6', ink: '#000000' },
    'white ink on a lifted dark paper': { primary: '#84cc16', dark: { paper: '#2e2e2e', ink: '#ffffff' } },
    'a pale ink on a grey paper': { primary: '#00ffff', paper: '#e8e8e8', ink: '#9a9a9a' },
  };
  for (const [label, input] of Object.entries(variants)) {
    const brand = defineBrand(input);
    for (const mode of modes) {
      test(`${label} ${mode}`, () => guarantees(brand, mode));
    }
  }
});

describe('pages held where every promise keeps', () => {
  test('a paper too dark for light mode is lifted, and says so', () => {
    for (const paper of ['#3a3a3a', '#dddddd', '#efe9dc']) {
      const brand = defineBrand({ primary: '#245c46', paper });
      assert.notEqual(step(brand.colors.neutral.light, 1), paper);
      assert.ok(
        brand.warnings.some((w) => w.startsWith('neutral light') && w.includes(paper)),
        `${paper}: ${brand.warnings.join(' / ')}`,
      );
    }
  });

  test('a paper too light for dark mode is deepened, and says so', () => {
    const brand = defineBrand({ primary: '#245c46', dark: { paper: '#333333' } });
    assert.notEqual(step(brand.colors.neutral.dark, 1), '#333333');
    assert.ok(brand.warnings.some((w) => w.startsWith('neutral dark') && w.includes('#333333')));
  });

  test('papers and inks inside the limits are kept exactly, with nothing to report', () => {
    const input: BrandInput = {
      primary: '#245c46',
      paper: '#f8f7f4',
      ink: '#111216',
      dark: { paper: '#101114', ink: '#f5f6fa' },
    };
    const brand = defineBrand(input);
    assert.equal(step(brand.colors.neutral.light, 1), '#f8f7f4');
    assert.equal(step(brand.colors.neutral.light, 12), '#111216');
    assert.equal(step(brand.colors.neutral.dark, 1), '#101114');
    assert.deepEqual(brand.warnings, []);
  });
});

// The default brand as it was before indicators and page limits came in, to the last byte: steps 1 to 12, then the
// label on the fill, per colour and mode.
const DEFAULT_BRAND: Record<string, Record<Mode, string>> = {
  primary: {
    light: '#f7f9f8 #f4f7f5 #edf0ee #e6eae8 #dde2df #d2d9d5 #c4ccc7 #808884 #66736c #5d6962 #505b55 #1e2320 #ffffff',
    dark: '#1e2220 #232825 #2c312f #333936 #3a413d #454c48 #535b57 #79807c #b4c2ba #bfcac4 #becbc4 #e3eae6 #161817',
  },
  secondary: {
    light: '#f9fafa #f5f6f6 #eef0ef #e8e9e8 #e0e1e0 #d5d7d6 #c8cac9 #848785 #737775 #696c6a #555a58 #2e3431 #ffffff',
    dark: '#1d201f #242726 #2e312f #353836 #3d403e #484b49 #575a58 #7c7f7d #747775 #6a6c6b #c2c4c3 #e9ecea #ffffff',
  },
  accent: {
    light: '#f7f9f8 #f4f7f5 #edf0ee #e6eae8 #dde2df #d2d9d5 #c4ccc7 #808884 #66736c #5d6962 #505b55 #1e2320 #ffffff',
    dark: '#1e2220 #232825 #2c312f #333936 #3a413d #454c48 #535b57 #79807c #b4c2ba #bfcac4 #becbc4 #e3eae6 #161817',
  },
  neutral: {
    light: '#f9fafa #f5f6f6 #eef0ef #e8e9e8 #e0e1e0 #d5d7d6 #c8cac9 #848785 #737775 #696c6a #555a58 #2e3431 #ffffff',
    dark: '#1d201f #242726 #2e312f #353836 #3d403e #484b49 #575a58 #7c7f7d #747775 #6a6c6b #c2c4c3 #e9ecea #ffffff',
  },
  danger: {
    light: '#fbf8f7 #faf5f3 #f6edeb #f2e6e3 #eeddd9 #e7d1cd #ddc3bd #9d7e78 #94625a #875952 #764b44 #2f1c19 #ffffff',
    dark: '#23201e #2a2523 #362e2b #403431 #4a3b37 #574540 #6a534e #957873 #e6aea5 #e9bab3 #ecb9b1 #fce1dc #201514',
  },
  warning: {
    light: '#fdf8f2 #fef5e9 #fceddc #f9e5ce #f6dcbe #f2d1aa #ebc191 #ac7b3e #f59e0b #f6ae62 #8a4300 #361a00 #251400',
    dark: '#252016 #2d2517 #3c2d18 #463318 #523a18 #60431a #75511e #a37642 #ffa824 #ffb667 #ffb550 #ffe1b6 #251401',
  },
  success: {
    light: '#f4fbf5 #edfaef #e2f6e5 #d7f1db #caebcf #b9e4c0 #a4d9ad #559462 #11883d #0e7c37 #00681e #002a0d #ffffff',
    dark: '#18241b #1b2b1f #1e3724 #213f28 #24492c #295533 #31673e #4d8c5a #61db7f #82e096 #78e38f #c8f6cf #061c0b',
  },
  info: {
    light: '#f4f9ff #eef7ff #e2f0ff #d7eaff #cae2ff #bad8ff #a7caff #5c84d4 #2563eb #215ad7 #154bc2 #0f2043 #ffffff',
    dark: '#19222a #1c2735 #203049 #233757 #273f66 #2d4979 #385890 #5a7dc8 #71b7ff #8cc1ff #93c9ff #cfe9ff #0b1927',
  },
};

describe('indicators', () => {
  test('the default brand keeps every value it had, to the byte', () => {
    const brand = defineBrand({ primary: DEFAULT_INPUTS.primary ?? '' });
    for (const [name, expected] of Object.entries(DEFAULT_BRAND)) {
      for (const mode of modes) {
        const color = brand.colors[name as keyof Brand['colors']];
        assert.equal([...color[mode], color.on[mode]].join(' '), expected[mode], `${name} ${mode}`);
      }
    }
  });

  test('hold 3:1 on the page and on fill-3, and are step 9 wherever step 9 already does', () => {
    const inputs: BrandInput[] = [
      ...seeds.map((primary) => ({ primary })),
      { primary: '#facc15', secondary: '#00ffff', accent: '#84cc16', danger: '#fefefe', warning: '#d4d4d4' },
    ];
    for (const input of inputs) {
      const brand = defineBrand(input);
      for (const mode of modes) {
        const page = step(brand.colors.neutral[mode], 1);
        const under = track(brand, mode);
        for (const name of COLOR_NAMES) {
          const color = brand.colors[name];
          const fill = step(color[mode], 9);
          const at = `${input.primary} ${name} ${mode}`;
          assert.ok(contrast(color.indicator[mode], page) >= 3, `${at}: on the page`);
          assert.ok(contrast(color.indicator[mode], under) >= 3, `${at}: on fill-3 ${under}`);
          assert.ok(contrast(color.onIndicator[mode], color.indicator[mode]) >= 4.5, `${at}: its label`);
          if (contrast(fill, page) >= 3 && contrast(fill, under) >= 3) assert.equal(color.indicator[mode], fill, at);
        }
      }
    }
  });

  test('a light brand gets an indicator of its own in light mode, still in its hue', () => {
    for (const primary of ['#facc15', '#d4d4d4', '#84cc16', '#00ffff', '#fefefe']) {
      const color = defineBrand({ primary }).colors.primary;
      assert.notEqual(color.indicator.light, step(color.light, 9), primary);
      if (parseColor(primary).c > 0.05) {
        const gap = Math.abs(parseColor(color.indicator.light).h - parseColor(primary).h);
        assert.ok(Math.min(gap, 360 - gap) < 12, `${primary}: hue moved ${gap}`);
      }
    }
  });
});

describe('brand fidelity', () => {
  test('a brand colour that already carries readable labels is kept exactly', () => {
    const brand = defineBrand({ primary: '#245C46' });
    assert.equal(step(brand.colors.primary.light, 9), '#245c46');
    assert.deepEqual(brand.colors.primary.brand, { light: '#245c46', dark: '#245c46' });
    assert.deepEqual(brand.warnings, []);
  });

  test('a brand colour no label can read on moves, says so, and stays available as the brand', () => {
    const brand = defineBrand({ primary: '#2a78d6' });
    assert.notEqual(step(brand.colors.primary.light, 9), '#2a78d6');
    assert.equal(brand.colors.primary.brand?.light, '#2a78d6');
    assert.ok(brand.warnings.some((w) => w.startsWith('primary light') && w.includes('#2a78d6')));
  });

  test('dark mode lifts each colour to a light tone of itself, unless the brand gives its own', () => {
    const lifted = defineBrand({ primary: '#66736c' });
    assert.ok(parseColor(step(lifted.colors.primary.dark, 9)).l > 0.78);
    assert.notEqual(lifted.colors.primary.on.dark, '#ffffff');
    const own = defineBrand({ primary: '#245c46', dark: { primary: '#7fd1ae' } });
    assert.equal(step(own.colors.primary.dark, 9), '#7fd1ae');
    assert.deepEqual(own.colors.primary.brand, { light: '#245c46', dark: '#7fd1ae' });
  });

  test('the brand becomes the variables the stylesheet reads', () => {
    const style = brandStyle({ primary: '#245C46', dark: { primary: '#7fd1ae' }, paper: '#fafaf9' });
    assert.deepEqual(style, {
      '--cz-brand-primary': '#245c46',
      '--cz-brand-primary-dark': '#7fd1ae',
      '--cz-brand-paper': '#fafaf9',
    });
  });

  test('labels are white on deep colours and dark on light ones', () => {
    const orange = defineBrand({ primary: '#ea580c' });
    assert.equal(orange.colors.primary.on.light, '#ffffff');
    const yellow = defineBrand({ primary: '#facc15' });
    assert.notEqual(yellow.colors.primary.on.light, '#ffffff');
    assert.equal(step(yellow.colors.primary.light, 9), '#facc15');
  });

  test("without a paper and ink, the greys take the primary's hue", () => {
    const greys = defineBrand({ primary: '#3949ab' }).colors.neutral.light;
    const hue = parseColor('#3949ab').h;
    for (const n of [1, 12]) assert.ok(Math.abs(parseColor(step(greys, n)).h - hue) < 25, `step ${n}`);
  });

  test("the brand's own paper and ink become the page and the text", () => {
    const brand = defineBrand({ primary: '#5f8a6c', paper: '#f8f7f4', ink: '#35423b' });
    assert.equal(step(brand.colors.neutral.light, 1), '#f8f7f4');
    assert.equal(step(brand.colors.neutral.light, 12), '#35423b');
  });

  test("colour scales start from the brand's own paper, so soft fills always step away from it", () => {
    const brand = defineBrand(SAGE);
    for (const mode of modes) {
      const page = parseColor(step(brand.colors.neutral[mode], 1)).l;
      for (const name of ['primary', 'danger'] as const) {
        const s = brand.colors[name][mode];
        assert.ok(Math.abs(parseColor(step(s, 1)).l - page) < 0.012, `${name} ${mode} step 1`);
        assert.ok(Math.abs(parseColor(step(s, 3)).l - page) > 0.025, `${name} ${mode} step 3`);
      }
    }
  });

  test('without a secondary colour, secondary is the neutral scale', () => {
    const brand = defineBrand({ primary: '#245c46' });
    assert.deepEqual(brand.colors.secondary.light, brand.colors.neutral.light);
    const withSecondary = defineBrand({ primary: '#245c46', secondary: '#c2410c' });
    assert.equal(withSecondary.colors.secondary.brand?.light, '#c2410c');
  });

  test('fonts land on the properties the kit reads', () => {
    const style = brandStyle({ primary: '#245c46', fonts: { sans: 'Geist', mono: 'Geist Mono' } });
    assert.equal(style['--cz-font'], 'Geist');
    assert.equal(style['--cz-mono'], 'Geist Mono');
  });
});
