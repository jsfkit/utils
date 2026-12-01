import type { Color, ColorTransform, Fill, GradientColorStop, Line, RelativeRect, ThemeFormatScheme } from '@jsfkit/types';

/** The placeholder color (`phClr`) with the given transforms. */
function phClr (...transforms: ColorTransform[]): Color {
  const color: Color = {
    type: 'theme',
    value: 'phClr',
  };
  if (transforms.length) {
    color.transforms = transforms;
  }
  return color;
}

function linearGrad (angle: number, scaled: boolean, colorStops: GradientColorStop[]): Fill {
  return { type: 'linearGradient', colorStops, angle, scaled, rotWithShape: true };
}

function circleGrad (fillToRect: RelativeRect, colorStops: GradientColorStop[]): Fill {
  return {
    type: 'pathGradient',
    colorStops: colorStops,
    fillToRect,
    path: 'circle',
    rotWithShape: true,
  };
}

function lines (widths: number[], first: Color = phClr()): Line[] {
  return widths.map((width, i) => {
    return { width, fill: { type: 'solid', bg: i ? phClr() : first } };
  });
}

/** The format scheme of the Office 2007 and 2010 themes. */
export const FORMAT_SCHEME_2007: ThemeFormatScheme = {
  name: 'Office',
  fills: [
    { type: 'solid', bg: phClr() },
    linearGrad(16200000, true, [
      { offset: 0, color: phClr({ type: 'tint', value: 50 }, { type: 'satMod', value: 300 }) },
      { offset: 35, color: phClr({ type: 'tint', value: 37 }, { type: 'satMod', value: 300 }) },
      { offset: 100, color: phClr({ type: 'tint', value: 15 }, { type: 'satMod', value: 350 }) },
    ]),
    linearGrad(16200000, false, [
      { offset: 0, color: phClr({ type: 'shade', value: 51 }, { type: 'satMod', value: 130 }) },
      { offset: 80, color: phClr({ type: 'shade', value: 93 }, { type: 'satMod', value: 130 }) },
      { offset: 100, color: phClr({ type: 'shade', value: 94 }, { type: 'satMod', value: 135 }) },
    ]),
  ],
  backgroundFills: [
    { type: 'solid', bg: phClr() },
    circleGrad({ t: -80, b: 180, l: 50, r: 50 }, [
      { offset: 0, color: phClr({ type: 'tint', value: 40 }, { type: 'satMod', value: 350 }) },
      { offset: 40, color: phClr({ type: 'tint', value: 45 }, { type: 'shade', value: 99 }, { type: 'satMod', value: 350 }) },
      { offset: 100, color: phClr({ type: 'shade', value: 20 }, { type: 'satMod', value: 255 }) },
    ]),
    circleGrad({ t: 50, b: 50, l: 50, r: 50 }, [
      { offset: 0, color: phClr({ type: 'tint', value: 80 }, { type: 'satMod', value: 300 }) },
      { offset: 100, color: phClr({ type: 'shade', value: 30 }, { type: 'satMod', value: 200 }) },
    ]),
  ],
  lines: lines([ 9525, 25400, 38100 ], phClr({ type: 'shade', value: 95 }, { type: 'satMod', value: 105 })),
};

// The fills of the Office 2013 and later themes, which only differ in their line widths.
const fills2013: Fill[] = [
  { type: 'solid', bg: phClr() },
  linearGrad(5400000, false, [
    { offset: 0, color: phClr({ type: 'lumMod', value: 110 }, { type: 'satMod', value: 105 }, { type: 'tint', value: 67 }) },
    { offset: 50, color: phClr({ type: 'lumMod', value: 105 }, { type: 'satMod', value: 103 }, { type: 'tint', value: 73 }) },
    { offset: 100, color: phClr({ type: 'lumMod', value: 105 }, { type: 'satMod', value: 109 }, { type: 'tint', value: 81 }) },
  ]),
  linearGrad(5400000, false, [
    { offset: 0, color: phClr({ type: 'satMod', value: 103 }, { type: 'lumMod', value: 102 }, { type: 'tint', value: 94 }) },
    { offset: 50, color: phClr({ type: 'satMod', value: 110 }, { type: 'lumMod', value: 100 }, { type: 'shade', value: 100 }) },
    { offset: 100, color: phClr({ type: 'lumMod', value: 99 }, { type: 'satMod', value: 120 }, { type: 'shade', value: 78 }) },
  ]),
];

const backgroundFills2013: Fill[] = [
  { type: 'solid', bg: phClr() },
  { type: 'solid', bg: phClr({ type: 'tint', value: 95 }, { type: 'satMod', value: 170 }) },
  linearGrad(5400000, false, [
    { offset: 0, color: phClr({ type: 'tint', value: 93 }, { type: 'satMod', value: 150 }, { type: 'shade', value: 98 }, { type: 'lumMod', value: 102 }) },
    { offset: 50, color: phClr({ type: 'tint', value: 98 }, { type: 'satMod', value: 130 }, { type: 'shade', value: 90 }, { type: 'lumMod', value: 103 }) },
    { offset: 100, color: phClr({ type: 'shade', value: 63 }, { type: 'satMod', value: 120 }) },
  ]),
];

/** The format scheme of the Office 2013–2022 themes. */
export const FORMAT_SCHEME_2013: ThemeFormatScheme = {
  name: 'Office',
  fills: fills2013,
  backgroundFills: backgroundFills2013,
  lines: lines([ 6350, 12700, 19050 ]),
};

/** The format scheme of the Office 2023 theme. */
export const FORMAT_SCHEME_2023: ThemeFormatScheme = {
  name: 'Office',
  fills: fills2013,
  backgroundFills: backgroundFills2013,
  lines: lines([ 12700, 19050, 25400 ]),
};
