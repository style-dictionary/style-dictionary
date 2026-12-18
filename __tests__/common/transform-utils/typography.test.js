import { expect } from 'chai';
import {
  processFontFamily,
  wrapValueWithDoubleQuote,
} from '../../../lib/common/transform-utils/typography.js';

describe('common', () => {
  describe('transform-utils', () => {
    describe('typography', () => {
      describe('wrapValueWithDoubleQuote', () => {
        const cases = [
          ['ordinary strings', 'hello', 'hello'],
          ['empty strings', '', ''],
          ['embedded quotes', 'He said "hi"', 'He said \\"hi\\"'],
          ['backslashes', 'C:\\temp', 'C:\\\\temp'],
          ['trailing backslashes', 'path\\', 'path\\\\'],
          ['backslashes followed by quotes', '\\"', '\\\\\\"'],
          ['Unicode', 'বাংলা', 'বাংলা'],
          ['dollar sign', 'Price: $amount', 'Price: \\$amount'],
        ];
        const type = 'content';
        for (const usesDtcg of [false, true]) {
          for (const [description, value, escaped] of cases) {
            it(`should preserve ${description}`, () => {
              const token = usesDtcg ? { $type: type, $value: value } : { type, value };
              const result = wrapValueWithDoubleQuote(token, { usesDtcg });
              expect(result).to.equal(`"${escaped}"`);
            });
          }
        }
      });

      describe('processFontFamily', () => {
        const dtcgCases = [
          ['empty string', '', ''],
          ['comma in single font name', 'A,B', "'A,B'"],
          ['internal single quote and comma', "Font's, Name", "'Font\\'s, Name'"],
          ['backslash before single quote', "Foo\\'Bar", "'Foo\\\\\\'Bar'"],
          ['trailing backslash', 'Font\\', "'Font\\\\'"],
          ['partial double quotes', '"Lucida" Grande', '\'"Lucida" Grande\''],
          ['interior closing quotes', "'x'; color: red; 'z'", "'\\'x\\'; color: red; \\'z\\''"],
          ['lone single quote', "'", "'\\''"],
          ['unclosed trailing escaped quote', "'foo\\'", "'\\'foo\\\\\\''"],
          ['escaped backslash inside valid single-quoted literal', "'foo\\\\'", "'foo\\\\'"],
          ['embedded newline', 'Font\nName', "'Font\\a Name'"],
          [
            'escaped quote inside valid single-quoted literal',
            "'Font\\'s, Name'",
            "'Font\\'s, Name'",
          ],
        ];

        for (const [description, value, expected] of dtcgCases) {
          it(`should safely quote and escape ${description}`, () => {
            expect(
              processFontFamily({ $type: 'fontFamily', $value: value }, { usesDtcg: true }),
            ).to.equal(expected);
          });
        }

        it('should preserve quoted commas and apostrophes in legacy comma-separated strings', () => {
          expect(
            processFontFamily({ type: 'fontFamily', value: "'A,B', serif" }, { usesDtcg: false }),
          ).to.equal("'A,B', serif");
          expect(
            processFontFamily({ type: 'fontFamily', value: '"A,B", serif' }, { usesDtcg: false }),
          ).to.equal('"A,B", serif');
          expect(
            processFontFamily(
              { type: 'fontFamily', value: "chewie's font, han's font, sans-serif" },
              { usesDtcg: false },
            ),
          ).to.equal("'chewie\\'s font', 'han\\'s font', sans-serif");
          expect(
            processFontFamily(
              { type: 'fontFamily', value: "'80s Retro, sans-serif" },
              { usesDtcg: false },
            ),
          ).to.equal("'\\'80s Retro', sans-serif");
        });
      });
    });
  });
});
