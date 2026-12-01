import { describe, it, expect } from 'vitest';
import { THEMES } from './constants.ts';

const lineWidths = (key: string) => THEMES[key].formatScheme?.lines.map(line => line.width);

describe('THEMES', () => {
  it('gives every theme a format scheme with three styles in each list', () => {
    for (const theme of Object.values(THEMES)) {
      expect(theme.formatScheme?.fills).toHaveLength(3);
      expect(theme.formatScheme?.backgroundFills).toHaveLength(3);
      expect(theme.formatScheme?.lines).toHaveLength(3);
    }
  });

  it('uses the format scheme of each Office version', () => {
    expect(lineWidths('123820')).toEqual([ 9525, 25400, 38100 ]);
    expect(lineWidths('124226')).toEqual([ 9525, 25400, 38100 ]);
    expect(lineWidths('153222')).toEqual([ 6350, 12700, 19050 ]);
    expect(lineWidths('164011')).toEqual([ 6350, 12700, 19050 ]);
    expect(lineWidths('166925')).toEqual([ 6350, 12700, 19050 ]);
    expect(lineWidths('202300')).toEqual([ 12700, 19050, 25400 ]);
    expect(THEMES.default.formatScheme).toEqual(THEMES['202300'].formatScheme);
  });

  it('uses the placeholder color in its styles', () => {
    expect(THEMES.default.formatScheme?.fills[0]).toEqual({ type: 'solid', bg: { type: 'theme', value: 'phClr' } });
  });
});
