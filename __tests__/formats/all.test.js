import { expect } from 'chai';
import formats from '../../lib/common/formats.js';
import createFormatArgs from '../../lib/utils/createFormatArgs.js';
import { convertTokenData } from '../../lib/utils/convertTokenData.js';
import { deepmerge } from '../../lib/utils/deepmerge.js';
import { formats as fileFormats } from '../../lib/enums/index.js';

const file = {
  destination: 'output.txt',
  format: fileFormats.javascriptEs6,
  filter: {
    type: 'color',
  },
};

const tokens = {
  color: {
    red: {
      value: '#FF0000',
      type: 'color',
      original: { value: '#FF0000' },
      name: 'color_red',
      comment: 'comment',
      path: ['color', 'red'],
    },
  },
};

describe('formats', async () => {
  for (const key of Object.keys(formats)) {
    const format = formats[key].bind(file);

    describe('all', () => {
      it('should match ' + key + ' snapshot', async () => {
        const output = await format(
          createFormatArgs({
            dictionary: { tokens, allTokens: convertTokenData(tokens, { output: 'array' }) },
            file,
            platform: {},
          }),
          {},
          file,
        );
        await expect(output).to.matchSnapshot();
      });

      it('should match ' + key + ' snapshot with fileHeaderTimestamp set', async () => {
        const _file = deepmerge(file, {
          options: {
            formatting: {
              fileHeaderTimestamp: true,
            },
          },
        });
        const output = await format(
          createFormatArgs({
            dictionary: { tokens, allTokens: convertTokenData(tokens, { output: 'array' }) },
            file: _file,
            platform: {},
          }),
          {},
          _file,
        );
        await expect(output).to.matchSnapshot();
      });

      it('should return ' + key + ' as a string', async () => {
        const output = await format(
          createFormatArgs({
            dictionary: { tokens, allTokens: convertTokenData(tokens, { output: 'array' }) },
            file,
            platform: {},
          }),
          {},
          file,
        );
        expect(typeof output).to.equal('string');
      });
    });
  }
});

describe('formats', () => {
  describe(fileFormats.sketchPalette, () => {
    const format = formats[fileFormats.sketchPalette];

    it('should only output color tokens', async () => {
      const allTokens = [
        { name: 'red', value: '#ff0000', type: 'color' },
        { name: 'size', value: '1rem', type: 'dimension' },
      ];
      // @ts-expect-error format args are partial, only the props used are given
      const result = JSON.parse(await format({ dictionary: { allTokens }, options: {} }));
      expect(result.colors).to.eql(['#ff0000']);
    });

    it('should only output color tokens that use DTCG $type', async () => {
      const allTokens = [
        { name: 'red', $value: '#ff0000', $type: 'color' },
        { name: 'size', $value: '1rem', $type: 'dimension' },
      ];
      const result = JSON.parse(
        // @ts-expect-error format args are partial, only the props used are given
        await format({ dictionary: { allTokens }, options: { usesDtcg: true } }),
      );
      expect(result.colors).to.eql(['#ff0000']);
    });
  });
});
