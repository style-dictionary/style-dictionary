import { expect } from 'chai';
import StyleDictionary from 'style-dictionary';
import { outputReferencesFilter } from 'style-dictionary/utils';
import formats from '../../lib/common/formats.js';
import createFormatArgs from '../../lib/utils/createFormatArgs.js';
import { convertTokenData } from '../../lib/utils/convertTokenData.js';
import { formats as fileFormats } from '../../lib/enums/index.js';

const { androidResources } = fileFormats;

const tokens = {
  size: {
    font: {
      small: {
        value: '12rem',
        type: 'fontSize',
        original: {
          value: '12px',
        },
        name: 'size-font-small',
        path: ['size', 'font', 'small'],
      },
      large: {
        value: '18rem',
        type: 'fontSize',
        original: {
          value: '18px',
        },
        name: 'size-font-large',
        path: ['size', 'font', 'large'],
      },
    },
  },
  color: {
    base: {
      red: {
        value: '#ff0000',
        type: 'color',
        comment: 'comment',
        original: {
          value: '#FF0000',
          comment: 'comment',
        },
        name: 'color-base-red',
        path: ['color', 'base', 'red'],
      },
    },
    white: {
      value: '#ffffff',
      type: 'color',
      original: {
        value: '#ffffff',
      },
      name: 'color-white',
      path: ['color', 'white'],
    },
  },
};

const customTokens = {
  backgroundColor: {
    secondary: {
      name: 'backgroundColorSecondary',
      value: '#F2F3F4',
      type: 'color',
      original: {
        value: '#F2F3F4',
        type: 'color',
      },
    },
  },
  fontColor: {
    primary: {
      name: 'fontColorPrimary',
      value: '#000000',
      type: 'color',
      original: {
        value: '#000000',
        type: 'color',
      },
    },
  },
};

const format = formats[androidResources];
const file = {
  destination: 'output.xml',
  format: androidResources,
};

describe('formats', () => {
  describe(`android/resources`, () => {
    it('should match default snapshot', async () => {
      const f = await format(
        createFormatArgs({
          dictionary: { tokens, allTokens: convertTokenData(tokens, { output: 'array' }) },
          file,
          platform: {},
        }),
        {},
        file,
      );
      await expect(f).to.matchSnapshot();
    });

    it('with resourceType override should match snapshot', async () => {
      const file = { options: { resourceType: 'dimen' } };
      const f = await format(
        createFormatArgs({
          dictionary: { tokens, allTokens: convertTokenData(tokens, { output: 'array' }) },
          file,
          platform: {},
        }),
        {},
        file,
      );
      await expect(f).to.matchSnapshot();
    });

    it('with resourceMap override should match snapshot', async () => {
      const file = {
        options: {
          resourceMap: {
            color: 'color',
            fontColor: 'color',
            backgroundColor: 'color',
          },
        },
      };
      const f = await format(
        createFormatArgs({
          dictionary: {
            tokens: customTokens,
            allTokens: convertTokenData(customTokens, { output: 'array' }),
          },
          file,
          platform: {},
        }),
        {},
        file,
      );
      await expect(f).to.matchSnapshot();
    });

    describe('outputReferences', () => {
      /** @param {import('../../types/Format.ts').OutputReferences} outputReferences */
      const formatAliases = async (outputReferences) => {
        const sd = new StyleDictionary({
          tokens: {
            base: { value: '#ff0000', type: 'color' },
            alias: { value: '{base}', type: 'color' },
            first: { value: 'A', type: 'string' },
            second: { value: 'B', type: 'string' },
            aliasPadded: { value: ' {first} ', type: 'string' },
            aliasBoth: { value: '{first} {second}', type: 'string' },
            aliasObject: { value: { a: '{first}', b: '{second}' }, type: 'string' },
          },
          log: { verbosity: 'silent' },
          hooks: {
            transforms: {
              joinParts: {
                type: 'value',
                transitive: true,
                filter: (token) => typeof token.value === 'object',
                transform: (token) => Object.values(token.value).join(' '),
              },
            },
          },
          platforms: {
            android: {
              transforms: ['name/snake', 'joinParts'],
              files: [
                {
                  destination: 'colors.xml',
                  format: androidResources,
                  filter: (token) => /alias|second/.test(token.name),
                  options: { outputReferences },
                },
              ],
            },
          },
        });
        const [{ output }] = await sd.formatPlatform('android');
        return output;
      };

      it('should output the value when the outputReferences function returns false', async () => {
        const output = await formatAliases(outputReferencesFilter);
        expect(output).to.include('<color name="alias">#ff0000</color>');
      });

      it('should output a reference to a token that is filtered out', async () => {
        const output = await formatAliases(true);
        expect(output).to.include('<color name="alias">@color/base</color>');
      });

      it('should output the value when a reference is only a part of it', async () => {
        const output = await formatAliases(true);
        expect(output).to.include('<string name="alias_padded"> A </string>');
        expect(output).to.include('<string name="alias_both">A B</string>');
        expect(output).to.include('<string name="alias_object">A B</string>');
      });
    });
  });
});
