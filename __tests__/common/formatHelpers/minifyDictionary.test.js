import { expect } from 'chai';
import minifyDictionary from '../../../lib/common/formatHelpers/minifyDictionary.js';

describe('common', () => {
  describe('formatHelpers', () => {
    describe('minifyDictionary', () => {
      it('should replace each token with its value', () => {
        const tokens = {
          color: {
            red: { value: '#FF0000', name: 'color-red', path: ['color', 'red'] },
            blue: { value: '#0000FF', name: 'color-blue', path: ['color', 'blue'] },
          },
        };
        expect(minifyDictionary(tokens)).to.deep.equal({
          color: { red: '#FF0000', blue: '#0000FF' },
        });
      });

      it('should keep null properties instead of throwing', () => {
        const tokens = {
          color: {
            description: null,
            red: { value: '#FF0000', description: null },
          },
        };
        expect(minifyDictionary(tokens)).to.deep.equal({
          color: { description: null, red: '#FF0000' },
        });
      });

      it('should keep null properties instead of throwing for DTCG tokens', () => {
        const tokens = {
          color: {
            $description: null,
            red: { $value: '#FF0000', $description: null },
          },
        };
        expect(minifyDictionary(tokens, true)).to.deep.equal({
          color: { $description: null, red: '#FF0000' },
        });
      });
    });
  });
});
