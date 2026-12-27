/**
 * Capitalizes the first character of a string while preserving the rest.
 *
 * @param {string} str - The input string.
 * @returns {string} The string with its first character capitalized.
 * @throws {TypeError} If the input is not a string.
 */
export function capitalize(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string input');
  }

  if (str.length === 0) {
    return '';
  }

  const [firstChar, ...rest] = str;
  return firstChar.toUpperCase() + rest.join('');
}
