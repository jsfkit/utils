import type { Theme, ThemeFormatScheme } from '@jsfkit/types';
import { mkColorScheme } from './mkColorScheme.ts';
import { deepFreeze } from '../deepFreeze.ts';

export function mkTheme (
  pal: string[],
  majFont: string,
  minFont: string,
  formatScheme?: ThemeFormatScheme,
): Readonly<Theme> {
  const theme: Theme = {
    name: 'Office Theme',
    colorScheme: mkColorScheme(pal),
    fontScheme: {
      name: 'Office',
      major: {
        latin: { typeface: majFont },
      },
      minor: {
        latin: { typeface: minFont },
      },
    },
  };
  if (formatScheme) {
    theme.formatScheme = formatScheme;
  }
  return deepFreeze(theme);
}
