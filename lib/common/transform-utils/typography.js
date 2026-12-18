/**
 * @typedef {import('../../../types/DesignToken.d.ts').TransformedToken} Token
 * @typedef {import('../../../types/Config.d.ts').PlatformConfig} PlatformConfig
 * @typedef {import('../../../types/Config.d.ts').Config} Config
 */

/**
 * @param {string} character
 * @param {Token} token
 * @param {Config} options
 * @returns {string}
 */
export function wrapValueWith(character, token, options) {
  return `${character}${options.usesDtcg ? token.$value : token.value}${character}`;
}

/**
 * @param {Token} token
 * @param {Config} options
 * @returns {string}
 */
export function wrapValueWithDoubleQuote(token, options) {
  const value = options.usesDtcg ? token.$value : token.value;
  const escapedValue = String(value)
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\$/g, '\\$');
  return `"${escapedValue}"`;
}

/**
 * @param {string} name
 * @param {string|number} value
 * @param {string} unitType
 * @returns {string}
 */
export function throwSizeError(name, value, unitType) {
  throw new Error(
    `Invalid Number: '${name}: ${value}' is not a valid number, cannot transform to '${unitType}' \n`,
  );
}

/**
 * @param {PlatformConfig} config
 * @returns {number}
 */
export function getBasePxFontSize(config) {
  return (config && config.basePxFontSize) || 16;
}

// Single CSS <ident-token> (excluding `--` custom property prefixes) that can stand unquoted in `font-family`.
const UNQUOTED_CSS_FONT_IDENT = /^-?[a-zA-Z_\u{80}-\u{10FFFF}][a-zA-Z0-9_\-\u{80}-\u{10FFFF}]*$/u;

// Single closed CSS string literal (`'...'` or `"..."`) with no unescaped interior quotes or newlines.
const CSS_QUOTED_STRING = /^(?:'(?:[^'\\\r\n\f]|\\[\s\S])*'|"(?:[^"\\\r\n\f]|\\[\s\S])*")$/;

const PURE_REFERENCE = /^\s*\{[^{}]+\}\s*$/;

// Matches one comma-separated font item: either a closed CSS string literal spanning the item, or unquoted text up to `,`.
const COMMA_FONT_ITEM =
  /\s*((?:'(?:[^'\\\r\n\f]|\\[\s\S])*'|"(?:[^"\\\r\n\f]|\\[\s\S])*")(?=\s*(?:,|$))|[^,]*)\s*(?:,|$)/gy;

/**
 * @param {string} fontString
 * @returns {string}
 */
function quoteWrapFontFamily(fontString) {
  const fontName = fontString.trim();
  if (!fontName || CSS_QUOTED_STRING.test(fontName) || UNQUOTED_CSS_FONT_IDENT.test(fontName)) {
    return fontName;
  }
  const escaped = fontName
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r\n|\r|\n/g, '\\a ')
    .replace(/\f/g, '\\c ');
  return `'${escaped}'`;
}

/**
 * Splits a comma-separated font-family list on top-level commas while preserving commas inside closed quotes.
 * @param {string} value
 * @returns {string[]}
 */
function splitCommaSeparatedFonts(value) {
  /** @type {string[]} */
  const parts = [];
  for (let i = 0; i < value.length; ) {
    COMMA_FONT_ITEM.lastIndex = i;
    const match = /** @type {RegExpExecArray} */ (COMMA_FONT_ITEM.exec(value));
    parts.push(match[1].trim());
    i = COMMA_FONT_ITEM.lastIndex;
    if (value[i - 1] === ',' && i === value.length) {
      parts.push('');
    }
  }
  return parts;
}

/**
 * @param {string} value
 * @returns {boolean}
 */
function isFormattedCssFontList(value) {
  if (!value.includes(', ')) {
    return false;
  }
  const parts = splitCommaSeparatedFonts(value);
  return (
    parts.length > 1 &&
    parts.every((part) => CSS_QUOTED_STRING.test(part) || UNQUOTED_CSS_FONT_IDENT.test(part))
  );
}

/**
 * @param {Token} token
 * @param {Config} [options]
 */
export function processFontFamily(token, options = {}) {
  const { usesDtcg } = options;
  const val = usesDtcg ? token.$value : token.value;
  const type = usesDtcg ? token.$type : token.type;
  const originalVal = usesDtcg ? token.original?.$value : token.original?.value;

  /**
   * @param {string|string[]} family
   * @param {unknown} rawOriginal
   * @returns {string}
   */
  const formatFamily = (family, rawOriginal) => {
    if (Array.isArray(family)) {
      return family.map(quoteWrapFontFamily).join(', ');
    }
    if (typeof family === 'string') {
      if (!usesDtcg && family.includes(',')) {
        return splitCommaSeparatedFonts(family).map(quoteWrapFontFamily).join(', ');
      }
      if (
        usesDtcg &&
        typeof rawOriginal === 'string' &&
        PURE_REFERENCE.test(rawOriginal) &&
        isFormattedCssFontList(family)
      ) {
        return family;
      }
    }
    return quoteWrapFontFamily(family);
  };

  if (type === 'typography') {
    if (typeof val !== 'object' || val === null || !val.fontFamily) {
      return val;
    }
    const rawRefTarget =
      typeof originalVal === 'object' && originalVal !== null
        ? originalVal.fontFamily
        : originalVal;

    return {
      ...val,
      fontFamily: formatFamily(val.fontFamily, rawRefTarget),
    };
  }

  return formatFamily(val, originalVal);
}

/**
 * @param {Token} token
 * @param {Config} options
 */
export function transformCubicBezierCSS(token, options) {
  const val = options.usesDtcg ? token.$value : token.value;
  const type = options.usesDtcg ? token.$type : token.type;

  /** @param {number[]|string} easing */
  const transformEasing = (easing) => {
    if (Array.isArray(easing)) {
      return `cubic-bezier(${easing.join(', ')})`;
    }
    return easing;
  };

  if (type === 'transition') {
    if (val.timingFunction) {
      return {
        ...val,
        timingFunction: transformEasing(val.timingFunction),
      };
    }
    return val;
  }
  return transformEasing(val);
}
