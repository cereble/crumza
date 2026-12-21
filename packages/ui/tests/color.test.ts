import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { brandStyle, defineBrand } from '../src/lib/brand/brand.ts';
import { normalizeHex } from '../src/lib/brand/color.ts';

describe('brand colours read every form CSS takes', () => {
  test('hex, rgb(), hsl() and hwb() in modern and comma syntax', () => {
    const green = '#245c46';
    for (const form of [
      '#245C46',
      '#245c46ff',
      'rgb(36 92 70)',
      'rgb(36, 92, 70)',
      'rgba(36, 92, 70, 1)',
      'rgb(36 92 70 / 1)',
      'rgb(36 92 70 / 100%)',
    ]) {
      assert.equal(normalizeHex(form), green, form);
    }
    assert.equal(normalizeHex('#abc'), '#aabbcc');
    assert.equal(normalizeHex('hsl(150 50% 40%)'), '#339966');
    assert.equal(normalizeHex('hsl(150, 50%, 40%)'), '#339966');
    assert.equal(normalizeHex('hsl(0.5turn 50% 40%)'), '#339999');
    assert.equal(normalizeHex('hwb(150 20% 40%)'), '#339966');
  });

  test('oklch(), oklab(), lab(), lch() and color() spaces, a wide colour clipped to sRGB', () => {
    assert.equal(normalizeHex('oklch(70% 0.1 145deg)'), normalizeHex('oklch(0.7 0.1 145)'));
    assert.equal(normalizeHex('oklab(0.5 0 0)'), normalizeHex('oklch(0.5 0 0)'));
    assert.equal(normalizeHex('color(srgb 0.2 0.4 0.3)'), '#33664d');
    assert.equal(normalizeHex('color(srgb-linear 1 1 1)'), '#ffffff');
    assert.equal(normalizeHex('color(display-p3 1 1 1)'), '#ffffff');
    assert.equal(normalizeHex('color(display-p3 0 1 0)'), '#00ff00');
    assert.equal(normalizeHex('color(xyz-d65 0.95046 1 1.08906)'), '#ffffff');
    assert.equal(normalizeHex('lab(100 0 0)'), '#ffffff');
    assert.equal(normalizeHex('lch(0 0 0)'), '#000000');
  });

  test('the brand functions take them too', () => {
    const brand = defineBrand({ primary: 'hsl(150 50% 40%)', danger: 'color(display-p3 0.7 0.2 0.2)' });
    assert.equal(brand.colors.primary.brand?.light, '#339966');
    assert.deepEqual(brandStyle({ primary: 'rgb(36 92 70 / 1)' }), { '--cz-brand-primary': '#245c46' });
  });

  test('refuse what is not an opaque colour, saying what to use', () => {
    assert.throws(() => normalizeHex('rgb(0 0 0 / 0.5)'), /opaque/);
    assert.throws(() => normalizeHex('#00000080'), /opaque/);
    assert.throws(() => normalizeHex('hsl(1 2)'), /Use #rrggbb/);
    assert.throws(() => normalizeHex('url(x)'), /Use #rrggbb/);
  });
});
