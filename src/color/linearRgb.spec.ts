import { describe, expect, it } from 'vitest';
import { blendLinear, linearToSrgb, srgbToLinear } from './linearRgb.ts';

describe('linear RGB', () => {
  it('converts the ends and middle of the sRGB curve', () => {
    expect(srgbToLinear(0)).toBe(0);
    expect(srgbToLinear(255)).toBe(1);
    expect(srgbToLinear(188)).toBeCloseTo(0.5, 2);
    expect(linearToSrgb(0)).toBe(0);
    expect(linearToSrgb(1)).toBe(255);
    expect(linearToSrgb(0.5)).toBeCloseTo(187.516, 3);
  });

  it('round trips every channel value exactly', () => {
    for (let c = 0; c <= 255; c++) {
      expect(linearToSrgb(srgbToLinear(c))).toBe(c);
    }
  });

  it('blends towards white or black, keeping the given part of the colour', () => {
    expect(blendLinear(255, 0, 0, 1, 1)).toEqual([ 255, 0, 0 ]);
    expect(blendLinear(255, 0, 0, 0, 1)).toEqual([ 255, 255, 255 ]);
    expect(blendLinear(255, 0, 0, 0, 0)).toEqual([ 0, 0, 0 ]);
    const [ r, g, b ] = blendLinear(255, 0, 0, 0.5, 0);
    expect([ Math.round(r), g, b ]).toEqual([ 188, 0, 0 ]);
  });
});
