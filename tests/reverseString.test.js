import { reverseString } from '../src/reverseString.js';

describe('reverseString', () => {
  test('reverses a standard word', () => {
    expect(reverseString('hello')).toBe('olleh');
  });

  test('reverses multiple words and preserves spaces', () => {
    expect(reverseString('hello world')).toBe('dlrow olleh');
  });

  test('preserves capitalization, numbers, and punctuation', () => {
    expect(reverseString('Hello, World! 123')).toBe('321 !dlroW ,olleH');
  });

  test('handles palindromes', () => {
    expect(reverseString('racecar')).toBe('racecar');
  });

  test('handles single-character strings', () => {
    expect(reverseString('a')).toBe('a');
  });

  test('handles empty strings', () => {
    expect(reverseString('')).toBe('');
  });

  test('handles unicode characters and emojis', () => {
    expect(reverseString('hi 👋')).toBe('👋 ih');
  });

  test('throws TypeError for non-string inputs', () => {
    expect(() => reverseString(123)).toThrow(TypeError);
    expect(() => reverseString(null)).toThrow(TypeError);
    expect(() => reverseString(undefined)).toThrow(TypeError);
    expect(() => reverseString(['a', 'b'])).toThrow(TypeError);
  });
});
