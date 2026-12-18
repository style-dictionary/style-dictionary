import { expect } from 'chai';
import Color from 'tinycolor2';
import StyleDictionary from 'style-dictionary';
import transforms from '../../lib/common/transforms.js';
import { transforms as transformNames } from '../../lib/enums/index.js';

const {
  nameCamel,
  nameKebab,
  nameSnake,
  nameConstant,
  namePascal,
  attributeColor,
  attributeCti,
  colorHex,
  colorHex8,
  colorHex8android,
  colorRgb,
  colorHsl4,
  colorHsl,
  colorComposeColor,
  colorUIColor,
  colorUIColorSwift,
  colorColorSwiftUI,
  colorHex8flutter,
  colorCss,
  colorSketch,
  colorOklch,
  colorOklab,
  colorP3,
  colorLch,
  sizeSp,
  sizeDp,
  sizeObject,
  sizeRemToSp,
  sizeRemToDp,
  sizePx,
  sizeRemToFloat,
  sizeRemToPt,
  sizeComposeRemToSp,
  sizeComposeEm,
  sizeComposeRemToDp,
  sizeComposeDp,
  sizeComposeSp,
  sizeSwiftRemToCGFloat,
  sizeRemToPx,
  sizePxToRem,
  sizeRem,
  sizeFlutterRemToDouble,
  contentQuote,
  htmlIcon,
  contentObjCLiteral,
  assetUrl,
  assetObjCLiteral,
  timeSeconds,
  fontFamilyCss,
  cubicBezierCss,
  typographyCssShorthand,
  borderCssShorthand,
  strokeStyleCssShorthand,
  transitionCssShorthand,
  shadowCssShorthand,
  assetPath,
} = transformNames;

describe('common', () => {
  describe('transforms', () => {
    const runTransform = (name, token, config = {}, options = {}) =>
      transforms[name].transform(token, config, options);

    describe('name', () => {
      describe(nameCamel, () => {
        it('should handle prefix', () => {
          expect(
            transforms[nameCamel].transform(
              {
                path: ['one', 'two', 'three'],
              },
              {
                prefix: 'prefix',
              },
            ),
          ).to.equal('prefixOneTwoThree');
        });

        it('should handle no prefix', () => {
          expect(
            transforms[nameCamel].transform(
              {
                path: ['one', 'two', 'three'],
              },
              {},
            ),
          ).to.equal('oneTwoThree');
        });
      });

      describe(nameKebab, () => {
        it('should handle prefix', () => {
          expect(
            transforms[nameKebab].transform(
              {
                path: ['one', 'two', 'three'],
              },
              {
                prefix: 'prefix',
              },
            ),
          ).to.equal('prefix-one-two-three');
        });

        it('should handle no prefix', () => {
          expect(
            transforms[nameKebab].transform(
              {
                path: ['one', 'two', 'three'],
              },
              {},
            ),
          ).to.equal('one-two-three');
        });
      });

      describe(nameSnake, () => {
        it('should handle prefix', () => {
          expect(
            transforms[nameSnake].transform(
              {
                path: ['one', 'two', 'three'],
              },
              {
                prefix: 'prefix',
              },
            ),
          ).to.equal('prefix_one_two_three');
        });

        it('should handle no prefix', () => {
          expect(
            transforms[nameSnake].transform(
              {
                path: ['one', 'two', 'three'],
              },
              {},
            ),
          ).to.equal('one_two_three');
        });
      });

      describe(nameConstant, () => {
        it('should handle prefix', () => {
          expect(
            transforms[nameConstant].transform(
              {
                path: ['one', 'two', 'three'],
              },
              {
                prefix: 'prefix',
              },
            ),
          ).to.equal('PREFIX_ONE_TWO_THREE');
        });

        it('should handle no prefix', () => {
          expect(
            transforms[nameConstant].transform(
              {
                path: ['one', 'two', 'three'],
              },
              {},
            ),
          ).to.equal('ONE_TWO_THREE');
        });
      });

      describe('DTCG $root tokens', () => {
        const expected = {
          [nameCamel]: ['prefixColorAccent', 'prefixColorAccentLight', 'prefixColorRootAccent'],
          [nameKebab]: [
            'prefix-color-accent',
            'prefix-color-accent-light',
            'prefix-color-root-accent',
          ],
          [nameSnake]: [
            'prefix_color_accent',
            'prefix_color_accent_light',
            'prefix_color_root_accent',
          ],
          [nameConstant]: [
            'PREFIX_COLOR_ACCENT',
            'PREFIX_COLOR_ACCENT_LIGHT',
            'PREFIX_COLOR_ROOT_ACCENT',
          ],
          [namePascal]: ['PrefixColorAccent', 'PrefixColorAccentLight', 'PrefixColorRootAccent'],
        };

        Object.entries(expected).forEach(([name, [root, sibling, nonTrailing]]) => {
          it(`${name} should ignore a trailing $root segment`, () => {
            const config = { prefix: 'prefix' };
            expect(runTransform(name, { path: ['color', 'accent', '$root'] }, config)).to.equal(
              root,
            );
            expect(runTransform(name, { path: ['color', 'accent', 'light'] }, config)).to.equal(
              sibling,
            );
            // only a trailing $root is a root token
            expect(runTransform(name, { path: ['color', '$root', 'accent'] }, config)).to.equal(
              nonTrailing,
            );
          });
        });
      });
    });

    describe('attribute', () => {
      describe(attributeColor, () => {
        it('should handle normal colors', () => {
          const attributes = transforms[attributeColor].transform(
            {
              value: '#aaaaaa',
            },
            {},
            {},
          );
          expect(attributes).to.have.nested.property('rgb.a', 1);
          expect(attributes).to.have.nested.property('rgb.r', 170);
          expect(attributes).to.have.nested.property('hsl.s', 0);
        });
        it('should handle colors with transparency', () => {
          const attributes = transforms[attributeColor].transform(
            {
              value: '#aaaaaa99',
            },
            {},
            {},
          );
          const attributes2 = transforms[attributeColor].transform(
            {
              value: 'rgba(170,170,170,0.6)',
            },
            {},
            {},
          );
          expect(attributes).to.have.nested.property('rgb.a', 0.6);
          expect(attributes).to.have.nested.property('rgb.r', 170);
          expect(attributes).to.have.nested.property('hsl.s', 0);
          expect(attributes2).to.have.nested.property('rgb.a', 0.6);
          expect(attributes2).to.have.nested.property('rgb.r', 170);
          expect(attributes2).to.have.nested.property('hsl.s', 0);
        });
      });

      describe(attributeCti, () => {
        const prop = {
          path: ['color', 'background', 'button', 'primary', 'active', 'extra'],
        };
        const propShort = { path: ['color', 'primary'] };
        const propOverride = {
          path: ['button', 'primary', 'border', 'width'],
          attributes: { category: 'size', component: 'button' },
        };

        const attrs = transforms[attributeCti].transform(prop, {}, {});
        const attrsShort = transforms[attributeCti].transform(propShort, {}, {});
        const attrsOverride = transforms[attributeCti].transform(propOverride, {}, {});

        it('should assign attributes correctly', () => {
          expect(attrs).eql({
            category: 'color',
            type: 'background',
            item: 'button',
            subitem: 'primary',
            state: 'active',
          });
        });

        it('should not assign path props when path is short', () => {
          expect(attrsShort).eql({
            category: 'color',
            type: 'primary',
          });
        });

        it('should leave other attributes alone', () => {
          expect(attrsOverride).to.have.property('component', 'button');
        });

        it('should not override previously assigned path attributes', () => {
          expect(attrsOverride).to.have.property('category', 'size');
        });
      });
    });

    describe('color', () => {
      describe(colorHex, () => {
        it('should handle hex colors', () => {
          const value = transforms[colorHex].transform(
            {
              value: '#aaaaaa',
            },
            {},
            {},
          );
          expect(value).to.equal('#aaaaaa');
        });

        it('should handle hex8 colors', () => {
          const value = transforms[colorHex].transform(
            {
              value: '#aaaaaaaa',
            },
            {},
            {},
          );
          const value2 = transforms[colorHex].transform(
            {
              value: '#aaaaaaff',
            },
            {},
            {},
          );
          expect(value).to.equal('#aaaaaaaa');
          expect(value2).to.equal('#aaaaaa');
        });

        it('should handle rgb colors', () => {
          const value = transforms[colorHex].transform(
            {
              value: 'rgb(170,170,170)',
            },
            {},
            {},
          );
          expect(value).to.equal('#aaaaaa');
        });

        it('should handle rgba colors', () => {
          const value = transforms[colorHex].transform(
            {
              value: 'rgba(170,170,170,0.5)',
            },
            {},
            {},
          );
          const value2 = transforms[colorHex].transform(
            {
              value: 'rgba(170,170,170,1.0)',
            },
            {},
            {},
          );
          expect(value).to.equal('#aaaaaa80');
          expect(value2).to.equal('#aaaaaa');
        });

        it('should handle rgb (object) colors', () => {
          const value = transforms[colorHex].transform(
            {
              value: {
                r: '170',
                g: '170',
                b: '170',
              },
            },
            {},
            {},
          );
          expect(value).to.equal('#aaaaaa');
        });

        it('should handle rgba (object) colors', () => {
          const value = transforms[colorHex].transform(
            {
              value: {
                r: '170',
                g: '170',
                b: '170',
                a: '0.5',
              },
            },
            {},
            {},
          );
          const value2 = transforms[colorHex].transform(
            {
              value: {
                r: '170',
                g: '170',
                b: '170',
                a: '1.0',
              },
            },
            {},
            {},
          );
          expect(value).to.equal('#aaaaaa80');
          expect(value2).to.equal('#aaaaaa');
        });

        it('should handle hsl colors', () => {
          const value = transforms[colorHex].transform(
            {
              value: 'hsl(0,0,0.5)',
            },
            {},
            {},
          );
          expect(value).to.equal('#808080');
        });

        it('should handle hsla colors', () => {
          const value = transforms[colorHex].transform(
            {
              value: 'hsla(0,0,0.5,0.5)',
            },
            {},
            {},
          );
          const value2 = transforms[colorHex].transform(
            {
              value: 'hsla(0,0,0.5,1.0)',
            },
            {},
            {},
          );
          expect(value).to.equal('#80808080');
          expect(value2).to.equal('#808080');
        });

        it('should handle hsl (object) colors', () => {
          const value = transforms[colorHex].transform(
            {
              value: {
                h: '0',
                s: '0',
                l: '0.5',
              },
            },
            {},
            {},
          );
          expect(value).to.equal('#808080');
        });

        it('should handle hsla (object) colors', () => {
          const value = transforms[colorHex].transform(
            {
              value: {
                h: '0',
                s: '0',
                l: '0.5',
                a: '0.5',
              },
            },
            {},
            {},
          );
          const value2 = transforms[colorHex].transform(
            {
              value: {
                h: '0',
                s: '0',
                l: '0.5',
                a: '1.0',
              },
            },
            {},
            {},
          );
          expect(value).to.equal('#80808080');
          expect(value2).to.equal('#808080');
        });

        it('should handle DTCG sRGB object format', () => {
          const value = transforms[colorHex].transform(
            {
              $value: { colorSpace: 'srgb', components: [1, 0.42, 0.21], alpha: 1 },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          expect(value).to.equal('#ff6b36');
        });

        it('should handle DTCG object format with alpha', () => {
          const value = transforms[colorHex].transform(
            {
              $value: { colorSpace: 'srgb', components: [0.667, 0.667, 0.667], alpha: 0.5 },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          expect(value).to.equal('#aaaaaa80');
        });

        it('should handle DTCG oklch color space', () => {
          const value = transforms[colorHex].transform(
            {
              $value: { colorSpace: 'oklch', components: [0.628, 0.258, 29.23], alpha: 1 },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          // Should convert oklch to sRGB hex
          expect(value).to.match(/^#[0-9a-f]{6}$/i);
        });

        it('should use hex fallback for out-of-gamut colors', () => {
          const value = transforms[colorHex].transform(
            {
              $value: {
                colorSpace: 'display-p3',
                components: [1, 0, 0],
                alpha: 1,
                hex: '#ff0000',
              },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          expect(value).to.equal('#ff0000');
        });
      });

      describe(colorHex8, () => {
        it('should handle hex colors', () => {
          const value = transforms[colorHex8].transform(
            {
              value: '#aaaaaa',
            },
            {},
            {},
          );
          expect(value).to.equal('#aaaaaaff');
        });

        it('should handle rgb colors', () => {
          const value = transforms[colorHex8].transform(
            {
              value: 'rgb(170,170,170)',
            },
            {},
            {},
          );
          expect(value).to.equal('#aaaaaaff');
        });

        it('should handle rgba colors', () => {
          const value = transforms[colorHex8].transform(
            {
              value: 'rgba(170,170,170,0.6)',
            },
            {},
            {},
          );
          expect(value).to.equal('#aaaaaa99');
        });
      });

      describe(colorHex8android, () => {
        it('should handle colors without alpha', () => {
          const value = transforms[colorHex8android].transform(
            {
              value: '#aaaaaa',
            },
            {},
            {},
          );
          expect(value).to.equal('#ffaaaaaa');
        });

        it('should handle colors with alpha', () => {
          const value = transforms[colorHex8android].transform(
            {
              value: '#aaaaaa99',
            },
            {},
            {},
          );
          expect(value).to.equal('#99aaaaaa');
        });
      });

      describe(colorRgb, () => {
        it('should handle normal colors', () => {
          const value = transforms[colorRgb].transform(
            {
              value: '#aaaaaa',
            },
            {},
            {},
          );
          expect(value).to.equal('rgb(170, 170, 170)');
        });

        it('should handle colors with transparency', () => {
          const value = transforms[colorRgb].transform(
            {
              value: '#aaaaaa99',
            },
            {},
            {},
          );
          expect(value).to.equal('rgba(170, 170, 170, 0.6)');
        });

        it('should handle DTCG sRGB object format', () => {
          const value = transforms[colorRgb].transform(
            {
              $value: { colorSpace: 'srgb', components: [0.667, 0.667, 0.667], alpha: 1 },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          expect(value).to.equal('rgb(170, 170, 170)');
        });

        it('should handle DTCG object format with alpha', () => {
          const value = transforms[colorRgb].transform(
            {
              $value: { colorSpace: 'srgb', components: [0.667, 0.667, 0.667], alpha: 0.6 },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          expect(value).to.equal('rgba(170, 170, 170, 0.6)');
        });

        it('should output the shortest alpha that maps back to the same hex alpha', () => {
          /** @param {string} value */
          const transform = (value) => transforms[colorRgb].transform({ value }, {}, {});
          expect(transform('#00000001')).to.equal('rgba(0, 0, 0, 0.004)');
          expect(transform('#00000014')).to.equal('rgba(0, 0, 0, 0.08)');
          expect(transform('#000000ec')).to.equal('rgba(0, 0, 0, 0.925)');
          expect(transform('#000000fe')).to.equal('rgba(0, 0, 0, 0.996)');
          expect(transform('#00000080')).to.equal('rgba(0, 0, 0, 0.5)');
          expect(transform('#0008')).to.equal('rgba(0, 0, 0, 0.533)');
        });

        it('should keep an alpha written as a decimal as it is', () => {
          const legacy = transforms[colorRgb].transform({ value: 'rgba(0, 0, 0, 0.0625)' }, {}, {});
          expect(legacy).to.equal('rgba(0, 0, 0, 0.0625)');
          const dtcg = transforms[colorRgb].transform(
            {
              $value: { colorSpace: 'srgb', components: [0, 0, 0], alpha: 0.0625 },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          expect(dtcg).to.equal('rgba(0, 0, 0, 0.0625)');
        });
      });

      describe(colorHsl4, () => {
        it('should handle normal colors', () => {
          const value = transforms[colorHsl4].transform(
            {
              value: '#009688',
            },
            {},
            {},
          );
          expect(value).to.equal('hsl(174 100% 29%)');
        });

        it('should handle colors with transparency', () => {
          const value = transforms[colorHsl4].transform(
            {
              value: '#00968899',
            },
            {},
            {},
          );
          expect(value).to.equal('hsl(174 100% 29% / 0.6)');
        });

        it('should output the shortest alpha that maps back to the same hex alpha', () => {
          /** @param {string} value */
          const transform = (value) => transforms[colorHsl4].transform({ value }, {}, {});
          expect(transform('#00000001')).to.equal('hsl(0 0% 0% / 0.004)');
          expect(transform('#00000014')).to.equal('hsl(0 0% 0% / 0.08)');
          expect(transform('#000000ec')).to.equal('hsl(0 0% 0% / 0.925)');
          expect(transform('#000000fe')).to.equal('hsl(0 0% 0% / 0.996)');
          expect(transform('#00000080')).to.equal('hsl(0 0% 0% / 0.5)');
          expect(transform('#0008')).to.equal('hsl(0 0% 0% / 0.533)');
        });

        it('should keep an alpha written as a decimal as it is', () => {
          const legacy = transforms[colorHsl4].transform(
            { value: 'rgba(0, 0, 0, 0.0625)' },
            {},
            {},
          );
          expect(legacy).to.equal('hsl(0 0% 0% / 0.0625)');
          const dtcg = transforms[colorHsl4].transform(
            {
              $value: { colorSpace: 'srgb', components: [0, 0, 0], alpha: 0.0625 },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          expect(dtcg).to.equal('hsl(0 0% 0% / 0.0625)');
        });
      });

      describe(colorHsl, () => {
        it('should handle normal colors', () => {
          const value = transforms[colorHsl].transform(
            {
              value: '#009688',
            },
            {},
            {},
          );
          expect(value).to.equal('hsl(174, 100%, 29%)');
        });

        it('should handle colors with transparency', () => {
          const value = transforms[colorHsl].transform(
            {
              value: '#00968899',
            },
            {},
            {},
          );
          expect(value).to.equal('hsla(174, 100%, 29%, 0.6)');
        });

        it('should output the shortest alpha that maps back to the same hex alpha', () => {
          /** @param {string} value */
          const transform = (value) => transforms[colorHsl].transform({ value }, {}, {});
          expect(transform('#00000001')).to.equal('hsla(0, 0%, 0%, 0.004)');
          expect(transform('#00000014')).to.equal('hsla(0, 0%, 0%, 0.08)');
          expect(transform('#000000ec')).to.equal('hsla(0, 0%, 0%, 0.925)');
          expect(transform('#000000fe')).to.equal('hsla(0, 0%, 0%, 0.996)');
          expect(transform('#00000080')).to.equal('hsla(0, 0%, 0%, 0.5)');
          expect(transform('#0008')).to.equal('hsla(0, 0%, 0%, 0.533)');
        });

        it('should keep an alpha written as a decimal as it is', () => {
          const legacy = transforms[colorHsl].transform({ value: 'rgba(0, 0, 0, 0.0625)' }, {}, {});
          expect(legacy).to.equal('hsla(0, 0%, 0%, 0.0625)');
          const dtcg = transforms[colorHsl].transform(
            {
              $value: { colorSpace: 'srgb', components: [0, 0, 0], alpha: 0.0625 },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          expect(dtcg).to.equal('hsla(0, 0%, 0%, 0.0625)');
        });
      });

      describe(colorComposeColor, () => {
        it('should handle color without alpha', () => {
          const value = transforms[colorComposeColor].transform(
            {
              value: '#aaaaaa',
            },
            {},
            {},
          );
          expect(value).to.equal('Color(0xffaaaaaa)');
        });

        it('should handle color with alpha', () => {
          const value = transforms[colorComposeColor].transform(
            {
              value: '#aaaaaaff',
            },
            {},
            {},
          );
          expect(value).to.equal('Color(0xffaaaaaa)');
        });
      });

      describe(colorUIColor, () => {
        it('should handle normal colors', () => {
          const value = transforms[colorUIColor].transform(
            {
              value: '#aaaaaa',
            },
            {},
            {},
          );
          expect(value).to.equal(
            '[UIColor colorWithRed:0.667f green:0.667f blue:0.667f alpha:1.000f]',
          );
        });

        it('should retain enough precision when converting to decimal', () => {
          const value = transforms[colorUIColor].transform(
            {
              value: '#1d1d1d',
            },
            {},
            {},
          );
          expect(value).to.equal(
            '[UIColor colorWithRed:0.114f green:0.114f blue:0.114f alpha:1.000f]',
          );
        });

        it('should handle colors with transparency', () => {
          const value = transforms[colorUIColor].transform(
            {
              value: '#aaaaaa99',
            },
            {},
            {},
          );
          expect(value).to.equal(
            '[UIColor colorWithRed:0.667f green:0.667f blue:0.667f alpha:0.600f]',
          );
        });
      });

      describe(colorUIColorSwift, () => {
        it('should handle normal colors', () => {
          const value = transforms[colorUIColorSwift].transform(
            {
              value: '#aaaaaa',
            },
            {},
            {},
          );
          expect(value).to.equal('UIColor(red: 0.667, green: 0.667, blue: 0.667, alpha: 1)');
        });

        it('should retain enough precision when converting to decimal', () => {
          const value = transforms[colorUIColorSwift].transform(
            {
              value: '#1d1d1d',
            },
            {},
            {},
          );
          expect(value).to.equal('UIColor(red: 0.114, green: 0.114, blue: 0.114, alpha: 1)');
        });

        it('should handle colors with transparency', () => {
          const value = transforms[colorUIColorSwift].transform(
            {
              value: '#aaaaaa99',
            },
            {},
            {},
          );
          expect(value).to.equal('UIColor(red: 0.667, green: 0.667, blue: 0.667, alpha: 0.6)');
        });
      });

      describe(colorColorSwiftUI, () => {
        it('should handle normal colors', () => {
          const value = transforms[colorColorSwiftUI].transform(
            {
              value: '#aaaaaa',
            },
            {},
            {},
          );
          expect(value).to.equal('Color(red: 0.667, green: 0.667, blue: 0.667, opacity: 1)');
        });

        it('should retain enough precision when converting to decimal', () => {
          const value = transforms[colorColorSwiftUI].transform(
            {
              value: '#1d1d1d',
            },
            {},
            {},
          );
          expect(value).to.equal('Color(red: 0.114, green: 0.114, blue: 0.114, opacity: 1)');
        });

        it('should handle colors with transparency', () => {
          const value = transforms[colorColorSwiftUI].transform(
            {
              value: '#aaaaaa99',
            },
            {},
            {},
          );
          expect(value).to.equal('Color(red: 0.667, green: 0.667, blue: 0.667, opacity: 0.6)');
        });
      });

      describe(colorHex8flutter, () => {
        it('should handle colors without alpha', () => {
          const value = transforms[colorHex8flutter].transform(
            {
              value: '#aaaaaa',
            },
            {},
            {},
          );
          expect(value).to.equal('Color(0xFFAAAAAA)');
        });

        it('should handle colors with alpha', () => {
          const value = transforms[colorHex8flutter].transform(
            {
              value: '#aaaaaa99',
            },
            {},
            {},
          );
          expect(value).to.equal('Color(0x99AAAAAA)');
        });
      });

      describe(colorCss, () => {
        it('should handle normal colors', () => {
          const value = transforms[colorCss].transform(
            {
              value: 'rgb(170, 170, 170)',
            },
            {},
            {},
          );
          expect(value).to.equal('#aaaaaa');
        });

        it('should output hex for colors with an alpha of 1', () => {
          const value = transforms[colorCss].transform(
            {
              value: 'rgba(170, 170, 170, 1)',
            },
            {},
            {},
          );
          expect(value).to.equal('#aaaaaa');
        });

        it('should handle colors with transparency', () => {
          const value = transforms[colorCss].transform(
            {
              value: '#aaaaaa99',
            },
            {},
            {},
          );
          expect(value).to.equal('rgba(170, 170, 170, 0.6)');
        });

        it('should output the shortest alpha that maps back to the same hex alpha', () => {
          /** @param {string} value */
          const transform = (value) => transforms[colorCss].transform({ value }, {}, {});
          // 0x14 = 20/255 = 0.0784..., and 0.08 maps back to 0x14
          expect(transform('#00000014')).to.equal('rgba(0, 0, 0, 0.08)');
          // 0xec = 236/255, no two decimal value maps back to 0xec
          expect(transform('#000000ec')).to.equal('rgba(0, 0, 0, 0.925)');
          expect(transform('#00000001')).to.equal('rgba(0, 0, 0, 0.004)');
          expect(transform('#00000080')).to.equal('rgba(0, 0, 0, 0.5)');
          expect(transform('#00000000')).to.equal('rgba(0, 0, 0, 0)');
          // 4 digit hex, 0x88 = 136/255
          expect(transform('#0008')).to.equal('rgba(0, 0, 0, 0.533)');
          expect(transform('#000c')).to.equal('rgba(0, 0, 0, 0.8)');
        });

        it('should keep every hex alpha at 3 decimals or less without changing its value', () => {
          for (let i = 0; i < 255; i++) {
            const hex = `#000000${i.toString(16).padStart(2, '0')}`;
            const value = transforms[colorCss].transform({ value: hex }, {}, {});
            const alpha = value.slice('rgba(0, 0, 0, '.length, -1);
            expect(alpha, hex).to.match(/^(0|0\.\d{1,3})$/);
            expect(Math.round(Number(alpha) * 255), hex).to.equal(i);
          }
        });

        it('should preserve legacy alpha precision', () => {
          const value = transforms[colorCss].transform(
            {
              value: 'rgba(0, 0, 0, 0.0625)',
            },
            {},
            {},
          );
          expect(value).to.equal('rgba(0, 0, 0, 0.0625)');
        });

        it('should preserve DTCG alpha precision', () => {
          const value = transforms[colorCss].transform(
            {
              $value: { colorSpace: 'srgb', components: [0, 0, 0], alpha: 0.0625 },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          expect(value).to.equal('rgba(0, 0, 0, 0.0625)');
        });
      });

      describe(colorSketch, () => {
        it('should retain hex specificity', () => {
          const originalHex = '#0b7dbb';
          const value = transforms[colorSketch].transform(
            {
              value: originalHex,
            },
            {},
            {},
          );
          const newHex = Color({
            r: value.red * 255,
            g: value.green * 255,
            b: value.blue * 255,
          });
          expect(originalHex).equal(newHex.toHexString());
        });

        it('should handle DTCG sRGB object format', () => {
          const value = transforms[colorSketch].transform(
            {
              $value: { colorSpace: 'srgb', components: [0.5, 0.5, 0.5], alpha: 1 },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          expect(parseFloat(value.red)).to.be.closeTo(0.5, 0.01);
          expect(parseFloat(value.green)).to.be.closeTo(0.5, 0.01);
          expect(parseFloat(value.blue)).to.be.closeTo(0.5, 0.01);
          expect(value.alpha).to.equal(1);
        });
      });

      describe(colorOklch, () => {
        it('should transform hex color to oklch', () => {
          const value = transforms[colorOklch].transform(
            {
              value: '#ff0000',
            },
            {},
            {},
          );
          expect(value).to.match(/^oklch\(\d+\.\d+ \d+\.\d+ \d+\.\d+\)$/);
        });

        it('should handle colors with alpha', () => {
          const value = transforms[colorOklch].transform(
            {
              value: 'rgba(255, 0, 0, 0.5)',
            },
            {},
            {},
          );
          expect(value).to.match(/^oklch\(\d+\.\d+ \d+\.\d+ \d+\.\d+ \/ 0\.5\)$/);
        });

        it('should handle DTCG oklch object format', () => {
          const value = transforms[colorOklch].transform(
            {
              $value: { colorSpace: 'oklch', components: [0.7, 0.15, 180], alpha: 1 },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          expect(value).to.equal('oklch(0.7000 0.1500 180.00)');
        });

        it('should handle DTCG sRGB color conversion to oklch', () => {
          const value = transforms[colorOklch].transform(
            {
              $value: { colorSpace: 'srgb', components: [1, 0, 0], alpha: 1 },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          expect(value).to.match(/^oklch\(\d+\.\d+ \d+\.\d+ \d+\.\d+\)$/);
        });
      });

      describe(colorOklab, () => {
        it('should transform hex color to oklab', () => {
          const value = transforms[colorOklab].transform(
            {
              value: '#ff0000',
            },
            {},
            {},
          );
          expect(value).to.match(/^oklab\(\d+\.\d+ -?\d+\.\d+ -?\d+\.\d+\)$/);
        });

        it('should handle colors with alpha', () => {
          const value = transforms[colorOklab].transform(
            {
              value: 'rgba(255, 0, 0, 0.5)',
            },
            {},
            {},
          );
          expect(value).to.match(/^oklab\(\d+\.\d+ -?\d+\.\d+ -?\d+\.\d+ \/ 0\.5\)$/);
        });

        it('should handle DTCG oklab object format', () => {
          const value = transforms[colorOklab].transform(
            {
              $value: { colorSpace: 'oklab', components: [0.7, -0.1, 0.1], alpha: 1 },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          expect(value).to.equal('oklab(0.7000 -0.1000 0.1000)');
        });
      });

      describe(colorP3, () => {
        it('should transform hex color to display-p3', () => {
          const value = transforms[colorP3].transform(
            {
              value: '#ff0000',
            },
            {},
            {},
          );
          expect(value).to.match(/^color\(display-p3 \d+\.\d+ \d+\.\d+ \d+\.\d+\)$/);
        });

        it('should handle colors with alpha', () => {
          const value = transforms[colorP3].transform(
            {
              value: 'rgba(255, 0, 0, 0.5)',
            },
            {},
            {},
          );
          expect(value).to.match(/^color\(display-p3 \d+\.\d+ \d+\.\d+ \d+\.\d+ \/ 0\.5\)$/);
        });

        it('should handle DTCG display-p3 object format', () => {
          const value = transforms[colorP3].transform(
            {
              $value: { colorSpace: 'display-p3', components: [0.5, 0.5, 0.5], alpha: 1 },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          expect(value).to.equal('color(display-p3 0.50000 0.50000 0.50000)');
        });
      });

      describe(colorLch, () => {
        it('should transform hex color to lch', () => {
          const value = transforms[colorLch].transform(
            {
              value: '#ff0000',
            },
            {},
            {},
          );
          expect(value).to.match(/^lch\(\d+\.\d+% \d+\.\d+ \d+\.\d+\)$/);
        });

        it('should handle colors with alpha', () => {
          const value = transforms[colorLch].transform(
            {
              value: 'rgba(255, 0, 0, 0.5)',
            },
            {},
            {},
          );
          expect(value).to.match(/^lch\(\d+\.\d+% \d+\.\d+ \d+\.\d+ \/ 0\.5\)$/);
        });

        it('should handle DTCG lch object format', () => {
          const value = transforms[colorLch].transform(
            {
              $value: { colorSpace: 'lch', components: [50, 30, 180], alpha: 1 },
              $type: 'color',
            },
            {},
            { usesDtcg: true },
          );
          expect(value).to.equal('lch(50.00% 30.00 180.00)');
        });
      });
    });

    describe('dimension', () => {
      describe(sizeSp, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizeSp, { value: '12' });
          const pxValue = runTransform(sizeSp, { value: '12px' });
          const remValue = runTransform(sizeSp, { value: '12rem' });

          expect(unitlessValue).to.equal('12.00sp');
          expect(pxValue).to.equal('12.00sp');
          expect(remValue).to.equal('12.00sp');
        });

        it('should work with value object', () => {
          const pxValue = runTransform(sizeSp, { value: { value: 12, unit: 'px' } });
          const remValue = runTransform(sizeSp, { value: { value: 12, unit: 'rem' } });

          expect(pxValue).to.equal('12.00sp');
          expect(remValue).to.equal('12.00sp');
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform(sizeSp, { value: 'a' })).to.throw();
        });
      });

      describe(sizeDp, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizeDp, { value: '12' });
          const pxValue = runTransform(sizeDp, { value: '12px' });
          const remValue = runTransform(sizeDp, { value: '12rem' });

          expect(unitlessValue).to.equal('12.00dp');
          expect(pxValue).to.equal('12.00dp');
          expect(remValue).to.equal('12.00dp');
        });

        it('should work with value object', () => {
          const pxValue = runTransform(sizeDp, { value: { value: 12, unit: 'px' } });
          const remValue = runTransform(sizeDp, { value: { value: 12, unit: 'rem' } });

          expect(pxValue).to.equal('12.00dp');
          expect(remValue).to.equal('12.00dp');
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform(sizeDp, { value: 'a' })).to.throw();
        });
      });

      describe(sizeObject, () => {
        it('should work', () => {
          const value = runTransform(sizeObject, { value: '1px' });

          expect(value.original).to.equal('1px');
          expect(value.number).to.equal(1);
          expect(value.decimal).equal(0.01);
          expect(value.scale).to.equal(16);
        });

        it('should work with value object using px unit', () => {
          const pxValue = runTransform(sizeObject, { value: { value: 1, unit: 'px' } });

          expect(pxValue.original).to.deep.equal({ value: 1, unit: 'px' });
          expect(pxValue.number).to.equal(1);
          expect(pxValue.decimal).equal(0.01);
          expect(pxValue.scale).to.equal(16);
        });

        it('should work with value object using rem unit', () => {
          const remValue = runTransform(sizeObject, { value: { value: 1, unit: 'rem' } });

          expect(remValue.original).to.deep.equal({ value: 1, unit: 'rem' });
          expect(remValue.number).to.equal(1);
          expect(remValue.decimal).equal(0.01);
          expect(remValue.scale).to.equal(16);
        });

        it('should work with custom base font', () => {
          const value = runTransform(sizeObject, { value: '1' }, { basePxFontSize: 14 });

          expect(value.original).to.equal('1');
          expect(value.number).to.equal(1);
          expect(value.decimal).equal(0.01);
          expect(value.scale).to.equal(14);
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform(sizeObject, { value: 'a' })).to.throw();
        });
      });

      describe(sizeRemToSp, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizeRemToSp, { value: '1' });
          const unitlessFloatingValue = runTransform(sizeRemToSp, { value: 0.75 });

          expect(unitlessValue).to.equal('16.00sp');
          expect(unitlessFloatingValue).to.equal('12.00sp');
        });

        it('should work with value object', () => {
          const pxValue = runTransform(sizeRemToSp, { value: { value: 1, unit: 'px' } });
          const remValue = runTransform(sizeRemToSp, { value: { value: 1, unit: 'rem' } });

          expect(pxValue).to.equal('16.00sp');
          expect(remValue).to.equal('16.00sp');
        });

        it('converts rem to sp using custom base font', () => {
          const config = { basePxFontSize: 14 };
          const unitlessValue = runTransform(sizeRemToSp, { value: '1' }, config);
          const remValue = runTransform(sizeRemToSp, { value: { value: 1, unit: 'rem' } }, config);

          expect(unitlessValue).to.equal('14.00sp');
          expect(remValue).to.equal('14.00sp');
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform(sizeRemToSp, { value: 'a' })).to.throw();
        });
      });

      describe(sizeRemToDp, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizeRemToDp, { value: '1' });
          const remValue = runTransform(sizeRemToDp, { value: '0.75rem' });
          const pxValue = runTransform(sizeRemToDp, { value: '14px' });

          expect(unitlessValue).to.equal('16.00dp');
          expect(remValue).to.equal('12.00dp');
          expect(pxValue).to.equal('224.00dp');
        });

        it('should work with value object', () => {
          const remValue = runTransform(sizeRemToDp, { value: { value: 1, unit: 'rem' } });
          const pxValue = runTransform(sizeRemToDp, { value: { value: 16, unit: 'px' } });

          expect(remValue).to.equal('16.00dp');
          expect(pxValue).to.equal('256.00dp');
        });

        it('converts rem to dp using custom base font', () => {
          const config = { basePxFontSize: 14 };
          const value = runTransform(sizeRemToDp, { value: '1' }, config);
          const remValue = runTransform(sizeRemToDp, { value: { value: 1, unit: 'rem' } }, config);

          expect(value).to.equal('14.00dp');
          expect(remValue).to.equal('14.00dp');
        });

        // maybe this is not desired, but this has been the case since forever
        it('converts values with non-rem units as well', () => {
          const value = runTransform(
            sizeRemToDp,
            { value: { value: 16, unit: 'px' } },
            { basePxFontSize: 14 },
          );

          expect(value).to.equal('224.00dp');
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform(sizeRemToDp, { value: 'a' }, {}, {})).to.throw();
        });
      });

      describe(sizePx, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizePx, { value: '10' });
          const pxValue = runTransform(sizePx, { value: '10px' });
          const remValue = runTransform(sizePx, { value: '10rem' });

          expect(unitlessValue).to.equal('10px');
          expect(pxValue).to.equal('10px');
          expect(remValue).to.equal('10px'); // value transformation doesn't make sense here
        });

        it('should work for negative values', () => {
          const unitlessValue = runTransform(sizePx, { value: '-10' });
          const pxValue = runTransform(sizePx, { value: '-10px' });
          const remValue = runTransform(sizePx, { value: '-10rem' });

          expect(unitlessValue).to.equal('-10px');
          expect(pxValue).to.equal('-10px');
          expect(remValue).to.equal('-10px');
        });

        it('should work with value object', () => {
          const pxValue = runTransform(sizePx, { value: { value: 10, unit: 'px' } });
          const remValue = runTransform(sizePx, { value: { value: 10, unit: 'rem' } });

          expect(pxValue).to.equal('10px');
          expect(remValue).to.equal('10px'); // value transformation doesn't make sense here
        });

        it('should work for negative value objects', () => {
          const pxValue = runTransform(sizePx, { value: { value: -10, unit: 'px' } });
          const remValue = runTransform(sizePx, { value: { value: -10, unit: 'rem' } });

          expect(pxValue).to.equal('-10px');
          expect(remValue).to.equal('-10px'); // value transformation doesn't make sense here
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform(sizePx, { value: 'a' })).to.throw();
        });
      });

      describe(sizeRem, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizeRem, { value: '1' });
          const pxValue = runTransform(sizeRem, { value: '16px' });
          const remValue = runTransform(sizeRem, { value: '1rem' });

          expect(unitlessValue).to.equal('1rem');
          expect(pxValue).to.equal('16px');
          expect(remValue).to.equal('1rem');
        });

        it('should work for negative values with unit', () => {
          const value = runTransform(sizeRem, { value: '-1rem' });
          expect(value).to.equal('-1rem');
        });

        it('should work for negative values', () => {
          const value = runTransform(sizeRem, { value: '-1' });
          expect(value).to.equal('-1rem');
        });

        it('should work for positive values', () => {
          const value = runTransform(sizeRem, { value: '+1' });
          expect(value).to.equal('1rem');
        });

        it('should work for floating values', () => {
          const value = runTransform(sizeRem, { value: '.5' });
          expect(value).to.equal('0.5rem');
        });

        it('should work with value object', () => {
          const pxValue = runTransform(sizeRem, { value: { value: 16, unit: 'px' } });
          const unitlessValue = runTransform(sizeRem, { value: { value: 16 } });
          const remValue = runTransform(sizeRem, { value: { value: 5, unit: 'rem' } });

          // keep as is, the transform is not meant to transform values that already have a unit
          expect(pxValue).to.equal('16px');
          expect(remValue).to.equal('5rem');

          expect(unitlessValue).to.equal('16rem');
        });

        ['0', 0].forEach((value) => {
          it('zero value is returned without a unit and type remains the same', () => {
            expect(runTransform(sizeRem, { value })).to.equal(value);
          });
        });

        [
          { unit: undefined, value: '0' },
          { unit: undefined, value: 0 },
        ].forEach((value) => {
          it('zero value is returned without a unit and type remains the same', () => {
            expect(runTransform(sizeRem, { value })).to.equal(value.value);
          });
        });

        // Regression: 5.4.0 introduced an early `if (parsedVal === 0) return 0;` that
        // bypassed the unit-preservation branch, so a string dimension value of `"0em"`
        // (or any zero with a non-px unit) silently lost its unit and rendered as
        // `undefined` once the number-typed `0` propagated through CSS variable
        // serialization. The unit must be preserved when explicitly provided.
        it('should preserve the unit when value is zero with a non-pixel unit', () => {
          expect(runTransform(sizeRem, { value: '0em' })).to.equal('0em');
          expect(runTransform(sizeRem, { value: '0rem' })).to.equal('0rem');
          expect(runTransform(sizeRem, { value: { value: 0, unit: 'em' } })).to.equal('0em');
        });

        it('should not change the unit to rem if the value already has a unit and it is not a pixel unit', () => {
          const value = runTransform(sizeRem, { value: '1em' });
          const nonUnitValue = runTransform(sizeRem, { value: '5lightyears' });

          expect(value).to.equal('1em');
          expect(nonUnitValue).to.equal('5lightyears');
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform(sizeRem, { value: 'a' })).to.throw();
        });
      });

      describe(sizeRemToPt, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizeRemToPt, { value: '1' });
          const pxValue = runTransform(sizeRemToPt, { value: '1px' });
          const remValue = runTransform(sizeRemToPt, { value: '1rem' });

          expect(unitlessValue).to.equal('16.00pt');
          expect(pxValue).to.equal('16.00pt');
          expect(remValue).to.equal('16.00pt');
        });

        it('should work with value object', () => {
          const pxValue = runTransform(sizeRemToPt, { value: { value: 1, unit: 'px' } });
          const remValue = runTransform(sizeRemToPt, { value: { value: 1, unit: 'rem' } });

          expect(pxValue).to.equal('16.00pt');
          expect(remValue).to.equal('16.00pt');
        });

        it('converts rem to pt using custom base font', () => {
          const value = runTransform(sizeRemToPt, { value: '1' }, { basePxFontSize: 14 }, {});
          expect(value).to.equal('14.00pt');
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform(sizeRemToPt, { value: 'a' })).to.throw();
        });
      });

      describe(sizeRemToFloat, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizeRemToFloat, { value: '1' });
          const pxValue = runTransform(sizeRemToFloat, { value: '1px' });
          const remValue = runTransform(sizeRemToFloat, { value: '1rem' });

          expect(unitlessValue).to.equal('16.00f');
          expect(pxValue).to.equal('16.00f');
          expect(remValue).to.equal('16.00f');
        });

        it('should work with value object', () => {
          const pxValue = runTransform(sizeRemToFloat, { value: { value: 1, unit: 'px' } });
          const remValue = runTransform(sizeRemToFloat, { value: { value: 1, unit: 'rem' } });

          expect(pxValue).to.equal('16.00f');
          expect(remValue).to.equal('16.00f');
        });

        it('converts rem to float using custom base font', () => {
          const value = runTransform(sizeRemToFloat, { value: '1' }, { basePxFontSize: 14 }, {});
          expect(value).to.equal('14.00f');
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform(sizeRemToFloat, { value: 'a' })).to.throw();
        });
      });

      describe(sizeComposeRemToSp, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizeComposeRemToSp, { value: '1' });
          const pxValue = runTransform(sizeComposeRemToSp, { value: '1px' });
          const remValue = runTransform(sizeComposeRemToSp, { value: '1rem' });

          expect(unitlessValue).to.equal('16.00.sp');
          expect(pxValue).to.equal('16.00.sp');
          expect(remValue).to.equal('16.00.sp');
        });

        it('should work with value object', () => {
          const pxValue = runTransform(sizeComposeRemToSp, { value: { value: 10, unit: 'px' } });
          const remValue = runTransform(sizeComposeRemToSp, { value: { value: 1, unit: 'rem' } });

          expect(pxValue).to.equal('160.00.sp');
          expect(remValue).to.equal('16.00.sp');
        });

        it('converts rem to sp using custom base font', () => {
          const config = { basePxFontSize: 14 };
          const unitlessValue = runTransform(sizeComposeRemToSp, { value: '1' }, config);
          const remValue = runTransform(sizeComposeRemToSp, { value: '1rem' }, config);
          const pxValue = runTransform(sizeComposeRemToSp, { value: '10px' }, config);

          expect(unitlessValue).to.equal('14.00.sp');
          expect(remValue).to.equal('14.00.sp');
          expect(pxValue).to.equal('140.00.sp'); // expect pixel value to not be scaled
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform({ sizeComposeRemToSp, value: 'a' })).to.throw();
        });
      });

      describe(sizeComposeRemToDp, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizeComposeRemToDp, { value: '1' });
          const pxValue = runTransform(sizeComposeRemToDp, { value: '1px' });
          const remValue = runTransform(sizeComposeRemToDp, { value: '1rem' });

          expect(unitlessValue).to.equal('16.00.dp');
          expect(pxValue).to.equal('16.00.dp');
          expect(remValue).to.equal('16.00.dp');
        });

        it('should work with value object', () => {
          const pxValue = runTransform(sizeComposeRemToDp, { value: { value: 1, unit: 'px' } });
          const remValue = runTransform(sizeComposeRemToDp, { value: { value: 1, unit: 'rem' } });

          expect(pxValue).to.equal('16.00.dp');
          expect(remValue).to.equal('16.00.dp');
        });

        it('converts rem to dp using custom base font', () => {
          const config = { basePxFontSize: 14 };
          const value = runTransform(sizeComposeRemToDp, { value: 1 }, config);
          const pxValue = runTransform(
            sizeComposeRemToDp,
            { value: { value: 1, unit: 'px' } },
            config,
          );
          const remValue = runTransform(
            sizeComposeRemToDp,
            { value: { value: 1, unit: 'rem' } },
            config,
          );

          expect(value).to.equal('14.00.dp');
          expect(pxValue).to.deep.equal('14.00.dp'); // expect px value to not be scaled
          expect(remValue).to.deep.equal('14.00.dp');
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform(sizeComposeRemToDp, { value: 'a' })).to.throw();
        });
      });

      describe(sizeComposeEm, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizeComposeEm, { value: '10' });
          const pxValue = runTransform(sizeComposeEm, { value: '10px' });
          const remValue = runTransform(sizeComposeEm, { value: '10rem' });

          expect(unitlessValue).to.equal('10.em');
          expect(pxValue).to.equal('10.em');
          expect(remValue).to.equal('10.em');
        });

        it('should work with value object', () => {
          const pxValue = runTransform(sizeComposeEm, { value: { value: 10, unit: 'px' } });
          const remValue = runTransform(sizeComposeEm, { value: { value: 10, unit: 'rem' } });

          expect(pxValue).to.equal('10.em');
          expect(remValue).to.equal('10.em');
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform({ sizeComposeEm, value: 'a' })).to.throw();
        });
      });

      describe(sizeComposeSp, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizeComposeSp, { value: '12' });
          const pxValue = runTransform(sizeComposeSp, { value: '12px' });
          const remValue = runTransform(sizeComposeSp, { value: '12rem' });

          expect(unitlessValue).to.equal('12.00.sp');
          expect(pxValue).to.equal('12.00.sp');
          expect(remValue).to.equal('12.00.sp');
        });

        it('should work with value object', () => {
          const pxValue = runTransform(sizeComposeSp, { value: { value: 12, unit: 'px' } });
          const remValue = runTransform(sizeComposeSp, { value: { value: 12, unit: 'rem' } });

          expect(pxValue).to.equal('12.00.sp');
          expect(remValue).to.equal('12.00.sp');
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform(sizeComposeSp, { value: 'a' })).to.throw();
        });
      });

      describe(sizeComposeDp, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizeComposeDp, { value: '12' });
          const pxValue = runTransform(sizeComposeDp, { value: '12px' });
          const remValue = runTransform(sizeComposeDp, { value: '12rem' });

          expect(unitlessValue).to.equal('12.00.dp');
          expect(pxValue).to.equal('12.00.dp');
          expect(remValue).to.equal('12.00.dp');
        });

        it('should work with value object', () => {
          const pxValue = runTransform(sizeComposeDp, { value: { value: 12, unit: 'px' } });
          const remValue = runTransform(sizeComposeDp, { value: { value: 12, unit: 'rem' } });

          expect(pxValue).to.equal('12.00.dp');
          expect(remValue).to.equal('12.00.dp');
        });

        it('should throw an error if prop value is Nan', () => {
          expect(() => runTransform(sizeComposeDp, { value: 'a' })).to.throw();
        });
      });

      describe(sizeSwiftRemToCGFloat, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizeSwiftRemToCGFloat, { value: '1' });
          const pxValue = runTransform(sizeSwiftRemToCGFloat, { value: '1px' });
          const remValue = runTransform(sizeSwiftRemToCGFloat, { value: '1rem' });

          expect(unitlessValue).to.equal('CGFloat(16.00)');
          expect(pxValue).to.equal('CGFloat(16.00)');
          expect(remValue).to.equal('CGFloat(16.00)');
        });

        it('should work with value object', () => {
          const pxValue = runTransform(sizeSwiftRemToCGFloat, { value: { value: 1, unit: 'px' } });
          const remValue = runTransform(sizeSwiftRemToCGFloat, {
            value: { value: 1, unit: 'rem' },
          });

          expect(pxValue).to.equal('CGFloat(16.00)');
          expect(remValue).to.equal('CGFloat(16.00)');
        });

        it('converts rem to CGFloat using custom base font', () => {
          const config = { basePxFontSize: 14 };
          const unitlessValue = runTransform(sizeSwiftRemToCGFloat, { value: '1' }, config);
          const remValue = runTransform(
            sizeSwiftRemToCGFloat,
            { value: { value: 1, unit: 'rem' } },
            config,
          );

          expect(unitlessValue).to.equal('CGFloat(14.00)');
          expect(remValue).to.equal('CGFloat(14.00)');
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform(sizeSwiftRemToCGFloat, { value: 'a' })).to.throw();
        });
      });

      describe(sizeRemToPx, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizeRemToPx, { value: '1' });
          const pxValue = runTransform(sizeRemToPx, { value: '1px' });
          const remValue = runTransform(sizeRemToPx, { value: '1rem' });

          expect(unitlessValue).to.equal('16px');
          expect(pxValue).to.equal('16px'); // transformation does not make sense
          expect(remValue).to.equal('16px');
        });

        it('should work with value object', () => {
          const pxValue = runTransform(sizeRemToPx, { value: { value: 1, unit: 'px' } });
          const remValue = runTransform(sizeRemToPx, { value: { value: 1, unit: 'rem' } });

          expect(pxValue).to.equal('16px');
          expect(remValue).to.equal('16px');
        });

        it('converts rem to px using custom base font', () => {
          const config = { basePxFontSize: 14 };
          const unitlessValue = runTransform(sizeRemToPx, { value: '1' }, config);
          const remValue = runTransform(sizeRemToPx, { value: { value: 1, unit: 'rem' } }, config);

          expect(unitlessValue).to.equal('14px');
          expect(remValue).to.equal('14px');
        });

        it('does not convert nor scale existing px value using custom base font', () => {
          const pxValue = runTransform(
            sizeRemToPx,
            { value: { value: 16, unit: 'px' } },
            { basePxFontSize: 14 },
          );

          expect(pxValue).to.equal('224px');
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform(sizeRemToPx, { value: 'a' })).to.throw();
        });
      });

      describe(sizePxToRem, () => {
        ['12', '12px', '12rem', { value: 12, unit: 'px' }, { value: 12, unit: 'rem' }].forEach(
          (value) => {
            it(`ignoring unit, scales "${value}" to rem`, () => {
              const val = runTransform(sizePxToRem, { value });

              expect(val).to.equal('0.75rem');
            });
          },
        );

        it('converts pixel to rem using custom base font', () => {
          ['14', '14px', '14rem', { value: 14, unit: 'px' }, { value: 14, unit: 'rem' }].forEach(
            (value) => {
              const val = runTransform(sizePxToRem, { value }, { basePxFontSize: 14 });
              expect(val).to.equal('1rem');
            },
          );
        });

        [
          '0',
          '0px',
          '0rem',
          { value: 0, unit: 'px' },
          { value: 0, unit: 'rem' },
          { value: '0', unit: 'rem' },
        ].forEach((value) => {
          it(`zero value "${value}" is returned without a unit`, () => {
            const val = runTransform(sizePxToRem, { value });
            if (typeof value === 'string' || typeof value.value === 'string') {
              expect(val).to.equal('0');
            } else {
              expect(val).to.equal(0);
            }
          });
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform(sizePxToRem, { value: 'a' })).to.throw();
        });
      });

      describe(sizeFlutterRemToDouble, () => {
        it('should work', () => {
          const unitlessValue = runTransform(sizeFlutterRemToDouble, { value: '1' });
          const pxValue = runTransform(sizeFlutterRemToDouble, { value: '1px' });
          const remValue = runTransform(sizeFlutterRemToDouble, { value: '1rem' });

          expect(unitlessValue).to.equal('16.00');
          expect(pxValue).to.equal('16.00');
          expect(remValue).to.equal('16.00');
        });

        it('should work with value object', () => {
          const pxValue = runTransform(sizeFlutterRemToDouble, { value: { value: 1, unit: 'px' } });
          const remValue = runTransform(sizeFlutterRemToDouble, {
            value: { value: 1, unit: 'rem' },
          });

          expect(pxValue).to.equal('16.00');
          expect(remValue).to.equal('16.00');
        });

        it('converts rem to double using custom base font', () => {
          const value = runTransform(
            sizeFlutterRemToDouble,
            { value: '1' },
            { basePxFontSize: 14 },
          );
          const pxValue = runTransform(
            sizeFlutterRemToDouble,
            { value: { value: 1, unit: 'px' } },
            { basePxFontSize: 14 },
          );
          const remValue = runTransform(
            sizeFlutterRemToDouble,
            { value: { value: 1, unit: 'rem' } },
            { basePxFontSize: 14 },
          );

          expect(value).to.equal('14.00');
          expect(pxValue).to.equal('14.00');
          expect(remValue).to.equal('14.00');
        });

        it('should throw an error if prop value is NaN', () => {
          expect(() => runTransform(sizeFlutterRemToDouble, { value: 'a' })).to.throw();
        });
      });
    });

    describe('misc', () => {
      describe(contentQuote, () => {
        it('should work', () => {
          const value = transforms[contentQuote].transform(
            {
              value: 'hello',
            },
            {},
            {},
          );
          expect(value).to.equal("'hello'");
        });
      });

      describe(htmlIcon, () => {
        it('should work', () => {
          const value = transforms[htmlIcon].transform(
            {
              value: '&#xE001;',
            },
            {},
            {},
          );
          expect(value).to.equal("'\\E001'");
        });
      });

      describe(contentObjCLiteral, () => {
        it('should work', () => {
          const value = transforms[contentObjCLiteral].transform(
            {
              value: 'hello',
            },
            {},
            {},
          );
          expect(value).to.equal('@"hello"');
        });
      });

      describe(assetUrl, () => {
        it('should work', () => {
          const value = transforms[assetUrl].transform(
            {
              value: 'https://example.com',
            },
            {},
            {},
          );
          expect(value).to.equal('url("https://example.com")');
        });

        it('should escape double quotes', () => {
          const value = transforms[assetUrl].transform(
            {
              value:
                'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="90" height="45"%3E%3Cpath d="M10 10h60" stroke="%2300F" stroke-width="5"/%3E%3Cpath d="M10 20h60" stroke="%230F0" stroke-width="5"/%3E%3Cpath d="M10 30h60" stroke="red" stroke-width="5"/%3E%3C/svg%3E"',
            },
            {},
            {},
          );
          expect(value).to.equal(
            'url("data:image/svg+xml,%3Csvg xmlns=\\"http://www.w3.org/2000/svg\\" width=\\"90\\" height=\\"45\\"%3E%3Cpath d=\\"M10 10h60\\" stroke=\\"%2300F\\" stroke-width=\\"5\\"/%3E%3Cpath d=\\"M10 20h60\\" stroke=\\"%230F0\\" stroke-width=\\"5\\"/%3E%3Cpath d=\\"M10 30h60\\" stroke=\\"red\\" stroke-width=\\"5\\"/%3E%3C/svg%3E\\"")',
          );
        });
      });

      describe(assetObjCLiteral, () => {
        it('should work', () => {
          const value = transforms[assetObjCLiteral].transform(
            {
              value: 'hello',
            },
            {},
            {},
          );
          expect(value).to.equal('@"hello"');
        });
      });

      describe(timeSeconds, () => {
        it('should work', () => {
          const value = transforms[timeSeconds].transform(
            {
              value: '1000',
            },
            {},
            {},
          );
          expect(value).to.equal('1s');
        });

        it('should convert unitless and millisecond time values to seconds', () => {
          expect(runTransform(timeSeconds, { value: 500, type: 'time' })).to.equal('0.5s');
          expect(runTransform(timeSeconds, { value: '500ms', type: 'time' })).to.equal('0.5s');
        });

        it('should not convert time values that are already in seconds', () => {
          expect(runTransform(timeSeconds, { value: '0.36s', type: 'time' })).to.equal('0.36s');
        });

        it('should convert DTCG duration object values to seconds', () => {
          expect(
            runTransform(
              timeSeconds,
              { $value: { value: 200, unit: 'ms' }, $type: 'duration' },
              {},
              { usesDtcg: true },
            ),
          ).to.equal('0.2s');

          expect(
            runTransform(
              timeSeconds,
              { $value: { value: 0.2, unit: 's' }, $type: 'duration' },
              {},
              { usesDtcg: true },
            ),
          ).to.equal('0.2s');
        });

        it('should keep the precision of the input through the conversion', () => {
          const durationToken = ($value) => ({ $value, $type: 'duration' });

          // sub-10ms durations would be rounded away by a fixed 2 decimals
          expect(
            runTransform(
              timeSeconds,
              durationToken({ value: 1, unit: 'ms' }),
              {},
              { usesDtcg: true },
            ),
          ).to.equal('0.001s');

          expect(
            runTransform(
              timeSeconds,
              durationToken({ value: 155, unit: 'ms' }),
              {},
              { usesDtcg: true },
            ),
          ).to.equal('0.155s');

          // floating point artifacts should not leak into the output,
          // 1.1 / 1000 is 0.0011000000000000001 in JS
          expect(
            runTransform(
              timeSeconds,
              durationToken({ value: 1.1, unit: 'ms' }),
              {},
              { usesDtcg: true },
            ),
          ).to.equal('0.0011s');

          // the division pushes small values into scientific notation,
          // 0.0001 / 1000 is 1e-7 in JS, which would be read as 0 decimals
          expect(
            runTransform(
              timeSeconds,
              durationToken({ value: 0.0001, unit: 'ms' }),
              {},
              { usesDtcg: true },
            ),
          ).to.equal('0.0000001s');

          // values above a second keep their decimals too, the division is
          // only accurate to 15 significant digits rather than 15 decimals
          expect(
            runTransform(
              timeSeconds,
              durationToken({ value: 123456.789, unit: 'ms' }),
              {},
              { usesDtcg: true },
            ),
          ).to.equal('123.456789s');
        });

        it('should not pad the output with decimals the input did not need', () => {
          const durationToken = ($value) => ({ $value, $type: 'duration' });

          expect(
            runTransform(
              timeSeconds,
              durationToken({ value: 1000000, unit: 'ms' }),
              {},
              { usesDtcg: true },
            ),
          ).to.equal('1000s');

          expect(
            runTransform(
              timeSeconds,
              durationToken({ value: 1, unit: 's' }),
              {},
              { usesDtcg: true },
            ),
          ).to.equal('1s');
        });

        it('should handle duration tokens that use string or unitless values', () => {
          expect(runTransform(timeSeconds, { value: '200ms', type: 'duration' })).to.equal('0.2s');
          expect(runTransform(timeSeconds, { value: 200, type: 'duration' })).to.equal('0.2s');
        });

        it('should match both time and duration tokens', () => {
          const { filter } = transforms[timeSeconds];
          expect(filter({ value: 200, type: 'time' }, {})).to.be.true;
          expect(filter({ value: 200, type: 'duration' }, {})).to.be.true;
          expect(
            filter({ $value: { value: 200, unit: 'ms' }, $type: 'duration' }, { usesDtcg: true }),
          ).to.be.true;
          expect(filter({ value: 200, type: 'number' }, {})).to.be.false;
        });
      });

      // FIXME: find a browser/node cross compatible way to transform local path
      // current implementation incorrectly uses process.cwd() rather than using
      // the filePath of the token to determine where the asset is located relative to the token that refers to it
      describe.skip(assetPath, () => {
        it('should work', () => {
          const value = transforms[transformNames.assetPath].transform(
            {
              value: 'foo.json',
            },
            {},
            {},
          );
          expect(value).to.equal('foo.json');
        });
      });
    });

    describe('composed', () => {
      describe(fontFamilyCss, () => {
        const fontFamilyTransform = (token) => transforms[fontFamilyCss].transform(token, {}, {});
        const dtcgFontFamilyTransform = (token) =>
          transforms[fontFamilyCss].transform(token, {}, { usesDtcg: true });

        it('should handle simple fontFamily as is', () => {
          expect(fontFamilyTransform({ value: 'Arial', type: 'fontFamily' })).to.equal('Arial');
        });

        it('should comma separated type fontFamily values', () => {
          expect(fontFamilyTransform({ value: 'Arial, sans-serif', type: 'fontFamily' })).to.equal(
            'Arial, sans-serif',
          );
        });

        it('should handle array type fontFamily values', () => {
          expect(
            fontFamilyTransform({ value: ['Arial', 'sans-serif'], type: 'fontFamily' }),
          ).to.equal('Arial, sans-serif');
        });

        it('should handle double quoted fontFamily values', () => {
          expect(
            fontFamilyTransform({
              value: 'Some Font, "With Double Quotes", \'And Single Quotes\'',
              type: 'fontFamily',
            }),
          ).to.equal("'Some Font', \"With Double Quotes\", 'And Single Quotes'");
        });

        it('should wrap fontFamily values with spaces in quotes', () => {
          expect(fontFamilyTransform({ value: 'Gill Sans', type: 'fontFamily' })).to.equal(
            "'Gill Sans'",
          );
          expect(
            fontFamilyTransform({
              value: 'Gill Sans, Arial, Comic Sans, Open Sans, sans-serif',
              type: 'fontFamily',
            }),
          ).to.equal("'Gill Sans', Arial, 'Comic Sans', 'Open Sans', sans-serif");
          expect(
            fontFamilyTransform({
              value: ['Gill Sans', 'Arial', 'Comic Sans', 'Open Sans', 'sans-serif'],
              type: 'fontFamily',
            }),
          ).to.equal("'Gill Sans', Arial, 'Comic Sans', 'Open Sans', sans-serif");
        });

        it('should handle fontFamily prop within typography tokens', () => {
          expect(
            fontFamilyTransform({
              value: {
                fontFamily: ['Gill Sans', 'sans-serif'],
                fontWeight: 300,
                fontSize: '20px',
                lineHeight: '1.5',
              },
              type: 'typography',
            }),
          ).to.eql({
            fontFamily: "'Gill Sans', sans-serif",
            fontWeight: 300,
            fontSize: '20px',
            lineHeight: '1.5',
          });

          expect(
            fontFamilyTransform({
              value: {
                fontWeight: 300,
                fontSize: '20px',
                lineHeight: '1.5',
              },
              type: 'typography',
            }),
          ).to.eql({
            fontWeight: 300,
            fontSize: '20px',
            lineHeight: '1.5',
          });
        });

        it('should quote single DTCG font names and array items containing commas or punctuation', () => {
          expect(dtcgFontFamilyTransform({ $value: 'A,B', $type: 'fontFamily' })).to.equal("'A,B'");
          expect(
            dtcgFontFamilyTransform({ $value: ['A,B', 'serif'], $type: 'fontFamily' }),
          ).to.equal("'A,B', serif");
          expect(fontFamilyTransform({ value: ['A,B', 'serif'], type: 'fontFamily' })).to.equal(
            "'A,B', serif",
          );
          expect(dtcgFontFamilyTransform({ $value: 'Red/Black', $type: 'fontFamily' })).to.equal(
            "'Red/Black'",
          );
          expect(dtcgFontFamilyTransform({ $value: '123Font', $type: 'fontFamily' })).to.equal(
            "'123Font'",
          );
        });

        it('should not double-quote already quoted font names containing commas', () => {
          expect(dtcgFontFamilyTransform({ $value: "'A,B'", $type: 'fontFamily' })).to.equal(
            "'A,B'",
          );
          expect(dtcgFontFamilyTransform({ $value: '"A,B"', $type: 'fontFamily' })).to.equal(
            '"A,B"',
          );
          expect(
            dtcgFontFamilyTransform({ $value: ["'A,B'", 'serif'], $type: 'fontFamily' }),
          ).to.equal("'A,B', serif");
          expect(
            dtcgFontFamilyTransform({ $value: ['"A,B"', 'serif'], $type: 'fontFamily' }),
          ).to.equal('"A,B", serif');
        });

        it('should keep CSS generic family and keyword identifiers unquoted', () => {
          for (const keyword of [
            'serif',
            'sans-serif',
            'monospace',
            'cursive',
            'fantasy',
            'system-ui',
            'ui-serif',
            'ui-sans-serif',
            'ui-monospace',
            'ui-rounded',
            'math',
            'emoji',
            'fangsong',
            'inherit',
            'initial',
            'unset',
            'revert',
            'revert-layer',
            '-apple-system',
          ]) {
            expect(dtcgFontFamilyTransform({ $value: keyword, $type: 'fontFamily' })).to.equal(
              keyword,
            );
          }
        });

        it('should preserve DTCG font names with commas across aliases and typography tokens', async () => {
          const sd = new StyleDictionary({
            tokens: {
              size: { $type: 'dimension', $value: '16px' },
              foundry: { $value: 'Foundry, Inc.' },
              rawComma: { $value: 'A,B' },
              singleComma: { $type: 'fontFamily', $value: 'A,B' },
              arrayComma: { $type: 'fontFamily', $value: ['A,B', 'serif'] },
              aliasSingle: { $type: 'fontFamily', $value: '{singleComma}' },
              aliasStack: { $type: 'fontFamily', $value: '{arrayComma}' },
              aliasRaw: { $type: 'fontFamily', $value: '{rawComma}' },
              interpolated: { $type: 'fontFamily', $value: '{foundry} Sans' },
              typoRef: {
                $type: 'typography',
                $value: { fontFamily: '{arrayComma}', fontSize: '{size}' },
              },
              typoDirect: {
                $type: 'typography',
                $value: { fontFamily: 'A,B', fontSize: '{size}' },
              },
            },
            platforms: { css: { transformGroup: 'css' } },
          });
          const { tokens } = await sd.getPlatformTokens('css');

          expect(tokens.singleComma.$value).to.equal("'A,B'");
          expect(tokens.arrayComma.$value).to.equal("'A,B', serif");
          expect(tokens.aliasSingle.$value).to.equal("'A,B'");
          expect(tokens.aliasStack.$value).to.equal("'A,B', serif");
          expect(tokens.aliasRaw.$value).to.equal("'A,B'");
          expect(tokens.interpolated.$value).to.equal("'Foundry, Inc. Sans'");
          expect(tokens.typoRef.$value).to.equal("16px 'A,B', serif");
          expect(tokens.typoDirect.$value).to.equal("16px 'A,B'");
        });
      });

      describe(cubicBezierCss, () => {
        const cubicBezierTransform = (token) => transforms[cubicBezierCss].transform(token, {}, {});

        it('should stringify cubicBezier values to cubicBezier() CSS function', () => {
          expect(cubicBezierTransform({ value: [0.5, 0, 1, 1], type: 'cubicBezier' })).to.equal(
            'cubic-bezier(0.5, 0, 1, 1)',
          );
          expect(cubicBezierTransform({ value: 'ease-in-out', type: 'cubicBezier' })).to.equal(
            'ease-in-out',
          );
        });

        it('should stringify transition token cubicBezier properties to cubicBezier() CSS function', () => {
          expect(
            cubicBezierTransform({
              value: {
                duration: '200ms',
                delay: '0ms',
                timingFunction: [0.5, 0, 1, 1],
              },
              type: 'transition',
            }),
          ).to.eql({
            duration: '200ms',
            delay: '0ms',
            timingFunction: 'cubic-bezier(0.5, 0, 1, 1)',
          });
          expect(
            cubicBezierTransform({
              value: {
                duration: '200ms',
                delay: '0ms',
                timingFunction: 'ease-in-out',
              },
              type: 'transition',
            }),
          ).to.eql({
            duration: '200ms',
            delay: '0ms',
            timingFunction: 'ease-in-out',
          });

          expect(
            cubicBezierTransform({
              value: {
                duration: '200ms',
                delay: '0ms',
              },
              type: 'transition',
            }),
          ).to.eql({
            duration: '200ms',
            delay: '0ms',
          });
        });
      });

      describe(typographyCssShorthand, () => {
        const typographyTransform = (value, platformConfig = {}) =>
          transforms[typographyCssShorthand].transform({ value }, platformConfig, {});

        it('transforms typography object to typography shorthand', () => {
          expect(
            typographyTransform({
              fontWeight: '500',
              fontSize: '20px',
              fontVariant: 'small-caps',
              fontWidth: 'condensed',
              fontStyle: 'italic',
              lineHeight: '1.5',
              fontFamily: 'Arial',
            }),
          ).to.equal('italic small-caps 500 condensed 20px/1.5 Arial');
        });

        it('transforms fontWeight prop according to fontweight map for CSS and px dimensions', () => {
          expect(
            typographyTransform({
              fontWeight: 300,
              fontSize: '20px',
              lineHeight: '1.5',
              fontFamily: 'Arial',
            }),
          ).to.equal('300 20px/1.5 Arial');
        });

        it('provides defaults for missing properties', () => {
          expect(typographyTransform({})).to.equal('16px sans-serif');
          expect(typographyTransform({}, { basePxFontSize: 12 })).to.equal('12px sans-serif');
        });

        it('should handle composed dimension values in fontFamily props', () => {
          expect(
            typographyTransform({
              fontSize: '20px',
              lineHeight: '1rem',
            }),
          ).to.equal('20px/1rem sans-serif');

          expect(
            typographyTransform({
              fontSize: { value: 20, unit: 'px' },
              lineHeight: { value: 1, unit: 'rem' },
            }),
          ).to.equal('20px/1rem sans-serif');
        });
      });

      // https://design-tokens.github.io/community-group/format/#border
      describe(borderCssShorthand, () => {
        const borderTransform = (value) =>
          transforms[borderCssShorthand].transform({ value, type: 'border' }, {}, {});

        it('transforms border object to border shorthand', () => {
          expect(
            borderTransform({
              width: '5px',
              style: 'dashed',
              color: '#000000',
            }),
          ).to.equal('5px dashed #000000');
        });

        // https://design-tokens.github.io/community-group/format/#example-fallback-for-object-stroke-style
        it('handles stroke style of type object using dashed fallback', () => {
          expect(
            borderTransform({
              width: '5px',
              style: {
                dashArray: ['0.5rem', '0.25rem'],
                lineCap: 'round',
              },
              color: '#000000',
            }),
          ).to.equal('5px dashed #000000');
        });

        it('handles color prop when using DTCGColorValue', () => {
          expect(
            borderTransform({
              width: '5px',
              style: {
                dashArray: ['0.5rem', '0.25rem'],
                lineCap: 'round',
              },
              color: {
                colorSpace: 'lab',
                components: [60.17, 93.54, -60.5],
              },
            }),
          ).to.match(/^5px dashed lab\(\d+.\d+ \d+.\d+ -\d+.\d+\)$/);

          // with alpha
          expect(
            borderTransform({
              width: '5px',
              style: {
                dashArray: ['0.5rem', '0.25rem'],
                lineCap: 'round',
              },
              color: {
                colorSpace: 'lab',
                components: [60.17, 93.54, -60.5],
                alpha: 0.5,
              },
            }),
          ).to.equal('5px dashed lab(60.17 93.54 -60.5 / 0.5)');
        });

        it('should handle composed dimension values in borderWidth props', () => {
          expect(
            borderTransform({
              width: '5px',
              style: {
                dashArray: ['0.5rem', '0.25rem'],
                lineCap: 'round',
              },
              color: '#000000',
            }),
          ).to.equal('5px dashed #000000');

          expect(
            borderTransform({
              width: { value: 5, unit: 'px' },
              style: {
                dashArray: [
                  { value: 0.5, unit: 'rem' },
                  { value: 0.25, unit: 'rem' },
                ],
                lineCap: 'round',
              },
              color: '#000000',
            }),
          ).to.equal('5px dashed #000000');
        });

        it.skip('supports specifying to what format the color prop should be stringified', () => {
          expect(
            transforms[borderCssShorthand].transform(
              {
                value: {
                  width: '5px',
                  style: {
                    dashArray: ['0.5rem', '0.25rem'],
                    lineCap: 'round',
                  },
                  color: {
                    colorSpace: 'lab',
                    components: [60.17, 93.54, -60.5],
                    alpha: 0.5,
                  },
                },
                type: 'border',
              },
              { cssShorthandsColorSpace: 'srgb', cssShorthandsColorFormat: 'rgba' },
              {},
            ),
          ).to.match(/^5px dashed rgba\(\d+(\.\d+)?%, \d+(\.\d+)?%, \d+(\.\d+)?%, \d+(\.\d+)?\)$/);
        });

        it('allows every property to be optional', () => {
          expect(borderTransform({})).to.equal('none');
        });
      });

      describe(strokeStyleCssShorthand, () => {
        const strokeTransform = (value, platformConfig = {}) =>
          transforms[strokeStyleCssShorthand].transform({ value }, platformConfig, {});

        it('transforms strokeStyle object value to strokeStyle CSS fallback string value', () => {
          expect(
            strokeTransform({
              dashArray: ['0.5rem', '0.25rem'],
              lineCap: 'round',
            }),
          ).to.equal('dashed');

          expect(strokeTransform('dotted')).to.equal('dotted');
        });
      });

      describe(transitionCssShorthand, () => {
        const transitionTransform = (value, platformConfig = {}) =>
          transforms[transitionCssShorthand].transform({ value }, platformConfig, {});

        it('transforms transition object value to transition CSS shorthand string value', () => {
          expect(
            transitionTransform({
              duration: '200ms',
              delay: '0ms',
              timingFunction: 'cubic-bezier(0.5, 0, 1, 1)',
            }),
          ).to.equal('200ms cubic-bezier(0.5, 0, 1, 1) 0ms');

          expect(
            transitionTransform({
              duration: '200ms',
              delay: '0ms',
              timingFunction: 'ease-in-out',
            }),
          ).to.equal('200ms ease-in-out 0ms');

          expect(transitionTransform('200ms linear 50ms')).to.equal('200ms linear 50ms');
        });

        it('transforms DTCG duration object values inside transition tokens', () => {
          expect(
            transforms[transitionCssShorthand].transform(
              {
                $value: {
                  duration: { value: 200, unit: 'ms' },
                  delay: { value: 0, unit: 'ms' },
                  timingFunction: 'ease-in-out',
                },
                $type: 'transition',
              },
              {},
              { usesDtcg: true },
            ),
          ).to.equal('200ms ease-in-out 0ms');

          expect(
            transforms[transitionCssShorthand].transform(
              {
                $value: {
                  duration: { value: 0.2, unit: 's' },
                  delay: { value: 50, unit: 'ms' },
                  timingFunction: 'linear',
                },
                $type: 'transition',
              },
              {},
              { usesDtcg: true },
            ),
          ).to.equal('0.2s linear 50ms');
        });

        it('treats unitless transition durations as milliseconds', () => {
          expect(
            transitionTransform({
              duration: 200,
              delay: 0,
              timingFunction: 'linear',
            }),
          ).to.equal('200ms linear 0ms');
        });
      });

      describe(shadowCssShorthand, () => {
        const shadowTransform = (value, platformConfig = {}) =>
          transforms[transformNames.shadowCssShorthand].transform({ value }, platformConfig, {});

        it('transforms shadow object value to shadow CSS shorthand string value', () => {
          expect(
            shadowTransform({
              type: 'inset',
              color: '#00000080',
              offsetX: '4px',
              offsetY: '4px',
              blur: '12px',
              spread: '6px',
            }),
          ).to.equal('inset 4px 4px 12px 6px #00000080');

          expect(shadowTransform('4px 4px 12px 6px #00000080')).to.equal(
            '4px 4px 12px 6px #00000080',
          );
        });

        it('transforms shadow object value with missing properties using defaults', () => {
          expect(shadowTransform({})).to.equal('0 0 0 #000000');
        });

        it('handles arrays of shadows', () => {
          expect(
            shadowTransform([
              {
                type: 'inset',
                color: '#000000',
                offsetX: '4px',
                offsetY: '4px',
                blur: '12px',
                spread: '6px',
              },
              {
                color: 'rgba(0,0,0, 0.4)',
                offsetX: '2px',
                offsetY: '2px',
                blur: '4px',
              },
            ]),
          ).to.equal('inset 4px 4px 12px 6px #000000, 2px 2px 4px rgba(0,0,0, 0.4)');
        });

        it('handles DTCG color values in shadows', () => {
          expect(
            shadowTransform([
              {
                type: 'inset',
                color: {
                  colorSpace: 'lab',
                  components: [60.17, 90, -60.5],
                },
                offsetX: '4px',
                offsetY: '4px',
                blur: '12px',
                spread: '6px',
              },
              {
                color: {
                  colorSpace: 'lab',
                  components: [60.17, 90, -60.5],
                  alpha: 0.5,
                },
                offsetX: '2px',
                offsetY: '2px',
                blur: '4px',
              },
            ]),
          ).to.equal(
            'inset 4px 4px 12px 6px lab(60.17 90 -60.5), 2px 2px 4px lab(60.17 90 -60.5 / 0.5)',
          );
        });

        it('supports DTCG inset boolean property', () => {
          expect(
            shadowTransform({
              inset: true,
              color: '#00000080',
              offsetX: '4px',
              offsetY: '4px',
              blur: '12px',
              spread: '6px',
            }),
          ).to.equal('inset 4px 4px 12px 6px #00000080');
        });

        it('handles DTCG dimension object value for offsetX,Y, blur, spread props of shadows', () => {
          expect(
            shadowTransform([
              {
                color: 'rgba(0,0,0, 0.4)',
                offsetX: { value: 2, unit: 'px' },
                offsetY: { value: 2, unit: 'px' },
                blur: { value: 4, unit: 'px' },
                spread: { value: 6, unit: 'px' },
              },
            ]),
          ).to.equal('2px 2px 4px 6px rgba(0,0,0, 0.4)');

          expect(
            shadowTransform([
              {
                type: 'inset',
                color: '#000000',
                offsetX: { value: 4, unit: 'px' },
                offsetY: { value: 4, unit: 'px' },
                blur: { value: 12, unit: 'px' },
                spread: { value: 6, unit: 'px' },
              },
              {
                color: 'rgba(0,0,0, 0.4)',
                offsetX: { value: 2, unit: 'px' },
                offsetY: { value: 2, unit: 'px' },
                blur: { value: 4, unit: 'px' },
              },
            ]),
          ).to.equal('inset 4px 4px 12px 6px #000000, 2px 2px 4px rgba(0,0,0, 0.4)');
        });

        // Probably we want to run transforms transitively on deep token props instead of specifying this via
        // platform config options
        it.skip('supports specifying to what format the color prop should be stringified', () => {
          expect(
            transforms[transformNames.shadowCssShorthand].transform(
              {
                value: [
                  {
                    type: 'inset',
                    color: {
                      colorSpace: 'lab',
                      components: [60.17, 90, -60.5],
                    },
                    offsetX: '4px',
                    offsetY: '4px',
                    blur: '12px',
                    spread: '6px',
                  },
                  {
                    color: {
                      colorSpace: 'lab',
                      components: [60.17, 90, -60.5],
                      alpha: 0.5,
                    },
                    offsetX: '2px',
                    offsetY: '2px',
                    blur: '4px',
                  },
                ],
              },
              { cssShorthandsColorSpace: 'srgb', cssShorthandsColorFormat: 'rgba' },
              {},
            ),
          ).to.match(
            /^inset 4px 4px 12px 6px rgba\(\d+(\.\d+)?%, \d+(\.\d+)?%, \d+(\.\d+)?%(, \d+(\.\d+)?)?\), 2px 2px 4px rgba\(\d+(\.\d+)?%, \d+(\.\d+)?%, \d+(\.\d+)?%(, \d+(\.\d+)?)?\)$/,
          );
        });
      });

      /**
       * The spec for gradient type tokens is not very well thought out at this moment
       * https://design-tokens.github.io/community-group/format/#gradient
       * This will inevitably change in a breaking manner, so any transform written as of the time of writing (13-05-24)
       * will require a breaking change when it does.
       * Therefore, a community-built custom transform is the better fit for now.
       */
      describe.skip('gradient/css/shorthand', () => {
        const gradientTransform = (value, platformConfig = {}) =>
          transforms['gradient/css/shorthand'].transform({ value }, platformConfig, {});

        it('transforms gradient object value to gradient CSS shorthand string value', () => {
          expect(
            gradientTransform([
              {
                color: '#0000ff',
                position: 0,
              },
              {
                color: '#ff0000',
                position: 1,
              },
            ]),
          ).to.equal('inset 4px 4px 12px 6px #000000, 2px 2px 4px rgba(0,0,0, 0.4)');

          expect(gradientTransform('4px 4px 12px 6px #00000080')).to.equal(
            '4px 4px 12px 6px #00000080',
          );
        });
      });
    });
  });
});
