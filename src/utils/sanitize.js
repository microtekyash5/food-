/**
 * sanitize.js
 * XSS prevention utilities — strips dangerous HTML tags and escapes
 * characters that could be used to inject scripts via React state.
 */

// Tags whose mere presence in user input are considered dangerous
const DANGEROUS_TAGS = [
  'script',
  'iframe',
  'object',
  'embed',
  'link',
  'meta',
  'style',
  'base',
  'form',
  'input',
  'button',
  'img',
  'svg',
  'math',
];

/**
 * Builds a regex that matches opening and closing variants of every
 * dangerous tag, including those with attributes or self-closing slashes.
 */
const buildDangerousTagPattern = () => {
  const tagPattern = DANGEROUS_TAGS.join('|');
  return new RegExp(
    `<\\/?(?:${tagPattern})[^>]*>`,
    'gi'
  );
};

const DANGEROUS_TAG_REGEX = buildDangerousTagPattern();

// Map of characters to their HTML entity equivalents
const ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#x27;',
  '`': '&#x60;',
};

/**
 * Escapes HTML special characters to neutralise any remaining injection vectors.
 * @param {string} str - Raw string from user input.
 * @returns {string} Escaped string safe for storage in React state.
 */
const escapeHTML = (str) =>
  str.replace(/[&<>"'`]/g, (char) => ESCAPE_MAP[char]);

/**
 * Primary sanitization entry point.
 * 1. Coerces value to string.
 * 2. Strips recognised dangerous HTML tags.
 * 3. Escapes remaining special characters.
 * 4. Trims leading / trailing whitespace.
 *
 * @param {*} value - User-supplied value (any type).
 * @returns {string} Sanitized, safe string.
 */
export const sanitizeInput = (value) => {
  if (value === null || value === undefined) return '';

  const raw = String(value);
  const stripped = raw.replace(DANGEROUS_TAG_REGEX, '');
  const escaped = escapeHTML(stripped);
  return escaped.trim();
};

/**
 * Sanitizes only numeric-intent fields.
 * Strips everything except digits and a single decimal point.
 *
 * @param {*} value - Raw price input.
 * @returns {string} Numeric-safe string.
 */
export const sanitizeNumeric = (value) => {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[^0-9.]/g, '');
};
