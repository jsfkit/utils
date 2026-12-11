import type { Color, ThemeColorScheme } from '@jsfkit/types';
import { parseRGBA } from './parseRGBA.ts';
import { hslToRgb } from './hslToRgb.ts';
import { INDEXED_COLORS, DEFAULT_THEME_COLOR_SCHEME, SCHEME_KEYS } from './constants.ts';
import { applyColorTransforms } from './applyColorTransforms.ts';
import type { RGBA } from './types.ts';
import { clamp } from './clamp.ts';
import { linearToSrgb } from './linearRgb.ts';

const BLACK: RGBA = [ 0, 0, 0, 1 ];

/** Parses a color's hex string, or returns black when it can't be parsed. */
function parseOrBlack (value?: string): RGBA {
  try {
    return parseRGBA(value);
  }
  catch {
    return [ ...BLACK ];
  }
}

/**
 * Resolves a JSF Color object to an RGBA tuple, with each channel rounded to a whole value. A color
 * that can't be resolved, such as a malformed hex value or a theme color the scheme doesn't have,
 * is black.
 *
 * @param color A JSF Color object.
 * @param [themeColors] A JSF ThemeColorScheme used to resolve Schema colors.
 * @param [indexedColors] A list of 6-digit hex codes to use to
 */
export function toRGBA (
  color: Color,
  themeColors: ThemeColorScheme = DEFAULT_THEME_COLOR_SCHEME,
  indexedColors: readonly string[] = INDEXED_COLORS,
): RGBA {
  let rgba: RGBA = [ ...BLACK ];

  if (color.type === 'theme') {
    // resolve a theme color from a theme
    const key = SCHEME_KEYS[color.value];
    const tColor = key ? themeColors[key] : undefined;
    // Ensure we don't end up in an infinitely recursing color resolution
    if (!tColor || tColor.type === 'theme') { return rgba; }
    // themeColor is now a non-theme Color, so we can pass it back through
    rgba = toRGBA(tColor, themeColors, INDEXED_COLORS);
  }
  else if (color.type === 'srgb') {
    rgba = parseOrBlack(color.value);
  }
  else if (color.type === 'scrgb') {
    rgba = [
      linearToSrgb(Math.max(0, color.red / 100)),
      linearToSrgb(Math.max(0, color.green / 100)),
      linearToSrgb(Math.max(0, color.blue / 100)),
      1,
    ];
  }
  else if (color.type === 'hsl') {
    // hslToRgb expects hue in 0–360, saturation and lightness in 0–1
    rgba = hslToRgb(color.hue, color.saturation / 100, color.lightness / 100);
  }
  else if (color.type === 'system' || color.type === 'preset') {
    rgba = parseOrBlack(color.value);
  }
  else if (color.type === 'indexed') {
    rgba = parseOrBlack(indexedColors[color.value]);
  }
  // else: "auto" color

  // finally, apply any needed transforms
  if (color.transforms?.length) {
    return applyColorTransforms(rgba, color.transforms);
  }
  return [
    Math.round(clamp(0, rgba[0], 255)),
    Math.round(clamp(0, rgba[1], 255)),
    Math.round(clamp(0, rgba[2], 255)),
    rgba[3],
  ];
}
