import { addComment } from '../../formatHelpers/createPropertyFormatter.js';
import { commentStyles, commentPositions } from '../../../enums/index.js';

/**
 * @typedef {import('../../../../types/DesignToken.d.ts').TransformedToken} TransformedToken
 * @typedef {import('../../../../types/Config.d.ts').Config} Config
 * @typedef {import('../../../../types/Config.d.ts').LocalOptions} LocalOptions
 */

/**
 * Wraps a value that is a comma-separated list, e.g. a font stack, in parentheses,
 * so that Sass reads it as a single map value instead of as several map entries.
 * Commas inside parentheses or quotes, e.g. in `rgba(0, 0, 0, 0.5)`, are not list separators.
 * @param {unknown} value
 */
function wrapListValue(value) {
  if (typeof value !== 'string') {
    return value;
  }
  let depth = 0;
  let quote = '';
  for (const char of value) {
    if (quote) {
      if (char === quote) quote = '';
    } else if (char === '"' || char === "'") {
      quote = char;
    } else if (char === '(') {
      depth++;
    } else if (char === ')') {
      depth--;
    } else if (char === ',' && depth === 0) {
      return `(${value})`;
    }
  }
  return value;
}

/**
 * @param {{
 *   allTokens: TransformedToken[]
 *   options: Config & LocalOptions
 *   header: string
 * }} opts
 */
export default ({ allTokens, options, header }) => {
  const _f = options.formatting ?? {};
  const f = {
    ..._f,
    indentation: _f.indentation ?? '  ',
    commentStyle: _f.commentStyle ?? commentStyles.short,
    commentPosition: _f.commentPosition ?? commentPositions.above,
  };
  return `
${header}$${options.mapName ?? 'tokens'}: (\n${allTokens
    .map((token, i, arr) => {
      const tokenString = `${f.indentation}'${token.name}': ${wrapListValue(
        options.usesDtcg ? token.$value : token.value,
      )}${i !== arr.length - 1 ? ',' : ''}`;
      if (token.comment && f.commentStyle !== commentStyles.none) {
        return addComment(tokenString, token.comment, f);
      }
      return tokenString;
    })
    .join(`\n`)}\n);`;
};
