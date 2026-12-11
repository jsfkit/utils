/**
 * A channel of an sRGB colour (0-255) in linear RGB (0-1)
 */
export function srgbToLinear (channel: number): number {
  const n = channel / 255;
  return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
}

/**
 * A channel in linear RGB (0-1) as an sRGB colour channel (0-255)
 */
export function linearToSrgb (value: number): number {
  const n = value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055;
  return Math.round(n * 255 * 1e6) / 1e6;
}

/**
 * Blends a colour towards white (a tint) or black (a shade), as DrawingML's `tint` and `shade`
 * transforms do: the channels are mixed in linear RGB.
 *
 * @param r The colour's red channel (0-255)
 * @param g The colour's green channel (0-255)
 * @param b The colour's blue channel (0-255)
 * @param keep How much of the colour to keep, from 0 to 1: the rest is white or black
 * @param towards What to blend towards: 1 for white, 0 for black
 */
export function blendLinear (
  r: number,
  g: number,
  b: number,
  keep: number,
  towards: 0 | 1,
): [ number, number, number ] {
  return [
    linearToSrgb(srgbToLinear(r) * keep + towards * (1 - keep)),
    linearToSrgb(srgbToLinear(g) * keep + towards * (1 - keep)),
    linearToSrgb(srgbToLinear(b) * keep + towards * (1 - keep)),
  ];
}
