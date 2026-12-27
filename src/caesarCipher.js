const ALPHABET_SIZE = 26;
const UPPERCASE_START = 65;
const UPPERCASE_END = 90;
const LOWERCASE_START = 97;
const LOWERCASE_END = 122;

function normalizeShift(shift) {
  // Modulo twice guarantees a positive offset in [0, 25] for negative and large shifts.
  return ((shift % ALPHABET_SIZE) + ALPHABET_SIZE) % ALPHABET_SIZE;
}

function getAlphabetBase(charCode) {
  if (charCode >= UPPERCASE_START && charCode <= UPPERCASE_END) {
    return UPPERCASE_START;
  }
  if (charCode >= LOWERCASE_START && charCode <= LOWERCASE_END) {
    return LOWERCASE_START;
  }
  return null;
}

function shiftCharacter(char, normalizedShift) {
  const charCode = char.charCodeAt(0);
  const base = getAlphabetBase(charCode);

  if (base === null) {
    return char;
  }

  const shiftedOffset = (charCode - base + normalizedShift) % ALPHABET_SIZE;
  return String.fromCharCode(base + shiftedOffset);
}

/**
 * Encrypts a string using a Caesar cipher with the given shift factor.
 * Preserves letter case and leaves non-alphabetical characters unchanged.
 *
 * @param {string} str - The text to cipher.
 * @param {number} shift - Integer shift factor (positive, negative, or > 26).
 * @returns {string} The ciphered string.
 * @throws {TypeError} If str is not a string or shift is not an integer.
 */
export function caesarCipher(str, shift) {
  if (typeof str !== 'string') {
    throw new TypeError('Input text must be a string');
  }
  if (typeof shift !== 'number' || !Number.isInteger(shift)) {
    throw new TypeError('Shift factor must be an integer');
  }

  const normalizedShift = normalizeShift(shift);
  if (normalizedShift === 0) {
    return str;
  }

  return [...str]
    .map((char) => shiftCharacter(char, normalizedShift))
    .join('');
}
