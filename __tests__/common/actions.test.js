import { expect } from 'chai';
import { fs } from 'style-dictionary/fs';
import StyleDictionary from 'style-dictionary';
import actions from '../../lib/common/actions.js';
import { clearOutput, dirExists, fileExists } from '../__helpers.js';

describe('common', () => {
  describe('actions', () => {
    describe('copy_assets', () => {
      beforeEach(() => {
        clearOutput();
      });

      afterEach(() => {
        clearOutput();
      });

      it('should remove the copied assets directory when cleaning', async () => {
        await fs.promises.mkdir('__tests__/__output/assets/fonts', { recursive: true });
        await fs.promises.writeFile('__tests__/__output/assets/fonts/font.woff2', 'font');
        const sd = new StyleDictionary({
          log: { verbosity: 'silent' },
          platforms: {
            web: {
              buildPath: '__tests__/__output/',
              actions: ['copy_assets'],
              files: [],
            },
          },
        });
        await sd.cleanPlatform('web');
        expect(dirExists('__tests__/__output/assets')).to.be.false;
      });
    });

    describe('android/copyImages', () => {
      const image = '__tests__/__assets/images/mdpi/flag_us_base.png';
      const output = '__tests__/__output/android/main/res/drawable-mdpi/flag_us.png';
      const config = { buildPath: '__tests__/__output/' };
      const action = actions['android/copyImages'];

      beforeEach(() => {
        clearOutput();
      });

      afterEach(() => {
        clearOutput();
      });

      it('should copy and remove asset images', async () => {
        const token = {
          value: image,
          type: 'asset',
          path: ['asset', 'image', 'flag', 'us', 'mdpi'],
          attributes: { state: 'mdpi' },
        };
        const dictionary = { allTokens: [token] };
        // @ts-expect-error dictionary is partial, only allTokens is used
        await action.do(dictionary, config, {});
        expect(fileExists(output)).to.be.true;
        // @ts-expect-error dictionary is partial, only allTokens is used
        await action.undo(dictionary, config, {});
        expect(fileExists(output)).to.be.false;
      });

      it('should copy and remove asset images that use DTCG $type', async () => {
        const token = {
          $value: image,
          $type: 'asset',
          path: ['asset', 'image', 'flag', 'us', 'mdpi'],
          attributes: { state: 'mdpi' },
        };
        const dictionary = { allTokens: [token] };
        // @ts-expect-error dictionary is partial, only allTokens is used
        await action.do(dictionary, config, { usesDtcg: true });
        expect(fileExists(output)).to.be.true;
        // @ts-expect-error dictionary is partial, only allTokens is used
        await action.undo(dictionary, config, { usesDtcg: true });
        expect(fileExists(output)).to.be.false;
      });
    });
  });
});
