import { expect } from 'chai';
import { wrapValueWithDoubleQuote } from '../../../lib/common/transform-utils/typography.js';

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
    });
  });
});
