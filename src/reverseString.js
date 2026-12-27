/**
 * Reverses the characters of a string.
 *
 * @param {string} str - The input string.
 * @returns {string} The reversed string.
 * @throws {TypeError} If the input is not a string.
 */
export function reverseString(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string input');
  }

  return [...str].reverse().join('');
}
