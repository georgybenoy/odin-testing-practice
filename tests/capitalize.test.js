import { capitalize } from '../src/capitalize.js';

describe('capitalize', () => {
  test('capitalizes the first character of a lowercase word', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  test('keeps an already capitalized string unchanged', () => {
    expect(capitalize('Hello')).toBe('Hello');
  });

  test('preserves the case of remaining characters', () => {
    expect(capitalize('hELLO')).toBe('HELLO');
    expect(capitalize('jAVASCRIPT')).toBe('JAVASCRIPT');
    expect(capitalize('hello world')).toBe('Hello world');
  });

  test('handles single-character strings', () => {
    expect(capitalize('a')).toBe('A');
    expect(capitalize('Z')).toBe('Z');
  });

  test('handles empty strings', () => {
    expect(capitalize('')).toBe('');
  });

  test('preserves strings starting with numbers, spaces, or punctuation', () => {
    expect(capitalize('123abc')).toBe('123abc');
    expect(capitalize(' hello')).toBe(' hello');
    expect(capitalize('!hello')).toBe('!hello');
  });

  test('handles accented and unicode characters', () => {
    expect(capitalize('école')).toBe('École');
  });

  test('throws TypeError for non-string inputs', () => {
    expect(() => capitalize(123)).toThrow(TypeError);
    expect(() => capitalize(null)).toThrow(TypeError);
    expect(() => capitalize(undefined)).toThrow(TypeError);
    expect(() => capitalize({})).toThrow(TypeError);
    expect(() => capitalize(['a'])).toThrow(TypeError);
  });
});
