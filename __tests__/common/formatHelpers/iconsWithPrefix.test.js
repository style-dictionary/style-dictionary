import { expect } from 'chai';
import iconsWithPrefix from '../../../lib/common/formatHelpers/iconsWithPrefix.js';

const expected = `$email: '\\E001';\n.sd-icon.email:before { content: $email; }`;

describe('common', () => {
  describe('formatHelpers', () => {
    describe('iconsWithPrefix', () => {
      it('should output icon tokens', () => {
        const tokens = [
          { name: 'email', value: "'\\E001'", type: 'icon', attributes: { item: 'email' } },
          { name: 'red', value: '#ff0000', type: 'color', attributes: { item: 'red' } },
        ];
        // @ts-expect-error tokens are partial, only the props used are given
        expect(iconsWithPrefix('$', tokens, {}, { prefix: 'sd' })).to.equal(expected);
      });

      it('should output icon tokens that use DTCG $type', () => {
        const tokens = [
          { name: 'email', $value: "'\\E001'", $type: 'icon', attributes: { item: 'email' } },
          { name: 'red', $value: '#ff0000', $type: 'color', attributes: { item: 'red' } },
        ];
        // @ts-expect-error tokens are partial, only the props used are given
        expect(iconsWithPrefix('$', tokens, { usesDtcg: true }, { prefix: 'sd' })).to.equal(
          expected,
        );
      });
    });
  });
});
