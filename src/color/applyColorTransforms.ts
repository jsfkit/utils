import type { ColorTransform } from '@jsfkit/types';
import { clamp } from './clamp.ts';
import { hslToRgb } from './hslToRgb.ts';
import { rgbToHsl } from './rgbToHsl.ts';
import { blendLinear } from './linearRgb.ts';
import type { RGBA } from './types.ts';

const HSL_OPS = {
  hue: 1,
  hueMod: 1,
  hueOff: 1,
  sat: 1,
  satMod: 1,
  satOff: 1,
  lum: 1,
  lumMod: 1,
  lumOff: 1,
  comp: 1,
};

/**
 * Given a set of RGBA colors, apply a list of color transformations on them and return the result.
 * Note that the {@link toRGBA} function does this automatically.
 *
 * @param rgba The base RGBA color to use.
 * @param transforms A list of `ColorTransform` objects to apply.
 * @returns A transformed RGBA color.
 */
export function applyColorTransforms (
  rgba: RGBA,
  transforms: ColorTransform[],
): RGBA {
  let [ r, g, b, a ] = rgba;
  let h: number = 0;
  let s: number = 0;
  let l: number = 0;
  for (const op of transforms) {
    const type = op.type;
    const isHSL = type in HSL_OPS;

    // if the upcoming transformation is in HSL space, convert color from RGB
    if (isHSL) {
      [ h, s, l ] = rgbToHsl(r, g, b);
    }

    // RGB channel transformations
    if (type === 'red') { r = op.value / 100 * 255; }
    else if (type === 'redMod') { r *= op.value / 100; }
    else if (type === 'redOff') { r += op.value / 100 * 255; }
    else if (type === 'green') { g = op.value / 100 * 255; }
    else if (type === 'greenMod') { g *= op.value / 100; }
    else if (type === 'greenOff') { g += op.value / 100 * 255; }
    else if (type === 'blue') { b = op.value / 100 * 255; }
    else if (type === 'blueMod') { b *= op.value / 100; }
    else if (type === 'blueOff') { b += op.value / 100 * 255; }

    // HSL channel transformations
    else if (type === 'hue') { h = op.value; }
    else if (type === 'hueMod') { h *= op.value / 100; }
    else if (type === 'hueOff') { h += op.value; }
    else if (type === 'sat') { s = op.value / 100; }
    else if (type === 'satMod') { s *= op.value / 100; }
    else if (type === 'satOff') { s += op.value / 100; }
    else if (type === 'lum') { l = op.value / 100; }
    else if (type === 'lumMod') { l *= op.value / 100; }
    else if (type === 'lumOff') { l += op.value / 100; }
    else if (type === 'comp') {
      // §5.1.2.2.7: The color rendered should be the complement of its input color
      h = (h + 180) % 360;
    }

    // Alpha channel transformations
    else if (type === 'alpha') { a = op.value / 100; }
    else if (type === 'alphaMod') { a *= op.value / 100; }
    else if (type === 'alphaOff') { a += op.value / 100; }

    // §5.1.2.2.17: Inverse; specifies the inverse of its input color.
    else if (type === 'inv') {
      r = 255 - r;
      g = 255 - g;
      b = 255 - b;
    }

    // §5.1.2.2.8/§5.1.2.2.18: Gamma / Inverse Gamma
    // These formulae operate on values normalised to [0, 1].
    else if (type === 'gamma') {
      // The output color rendered should be the sRGB gamma shift of the input color.
      r = (r / 255) ** (1 / 2.2) * 255;
      g = (g / 255) ** (1 / 2.2) * 255;
      b = (b / 255) ** (1 / 2.2) * 255;
    }
    else if (type === 'invGamma') {
      // The output color rendered by should be the inverse sRGB gamma shift of the input color.
      const invG = (n: number) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4) * 255;
      r = invG(r / 255);
      g = invG(g / 255);
      b = invG(b / 255);
    }

    // gray (Gray) §5.1.2.2.9
    if (type === 'gray') {
      // Grayscale of the input color, taking into relative intensities of the RGB primaries.
      // We use the WCAG 2.1 relative luminance, which expects [0, 1] input:
      // https://www.w3.org/TR/WCAG21/#dfn-relative-luminance
      const lin = (v: number) => {
        const n = v / 255;
        return n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
      };
      const lum = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
      r = lum * 255;
      g = lum * 255;
      b = lum * 255;
    }

    // §20.1.2.3.34/§20.1.2.3.31: Tint / Shade
    // The colour is blended with white or black, in linear RGB as Excel does. (A SpreadsheetML
    // tint, which works on HSL luminance instead, is expressed with lumMod and lumOff.)
    else if (type === 'tint') {
      [ r, g, b ] = blendLinear(r, g, b, clamp(0, op.value / 100, 1), 1);
    }
    else if (type === 'shade') {
      [ r, g, b ] = blendLinear(r, g, b, clamp(0, op.value / 100, 1), 0);
    }

    // if transformation used HSL space, convert color back to RGB
    if (isHSL) {
      [ r, g, b ] = hslToRgb(h, s, l);
    }
  }

  return [
    Math.trunc(clamp(0, r ?? 0, 255)),
    Math.trunc(clamp(0, g ?? 0, 255)),
    Math.trunc(clamp(0, b ?? 0, 255)),
    clamp(0, a ?? 0, 1),
  ];
}
