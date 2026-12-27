import { caesarCipher } from '../src/caesarCipher.js';

describe('caesarCipher', () => {
  test('shifts lowercase letters and wraps around the alphabet', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
  });

  test('preserves original letter case', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
    expect(caesarCipher('XYZ', 3)).toBe('ABC');
  });

  test('preserves spaces, punctuation, numbers, and special characters', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
    expect(caesarCipher('Test #1: 42% ready!', 4)).toBe('Xiwx #1: 42% viehc!');
  });

  test('supports negative shift factors and wraps backward', () => {
    expect(caesarCipher('abc', -3)).toBe('xyz');
    expect(caesarCipher('ABC', -3)).toBe('XYZ');
    expect(caesarCipher('Khoor, Zruog!', -3)).toBe('Hello, World!');
  });

  test('handles shift factors larger than 26 and smaller than -26', () => {
    expect(caesarCipher('xyz', 29)).toBe('abc');
    expect(caesarCipher('Hello, World!', 55)).toBe('Khoor, Zruog!');
    expect(caesarCipher('abc', -29)).toBe('xyz');
  });

  test('returns the original string for shifts that are multiples of 26', () => {
    expect(caesarCipher('Hello, World!', 0)).toBe('Hello, World!');
    expect(caesarCipher('Hello, World!', 26)).toBe('Hello, World!');
    expect(caesarCipher('Hello, World!', -26)).toBe('Hello, World!');
  });

  test('handles empty strings', () => {
    expect(caesarCipher('', 5)).toBe('');
  });

  test('throws TypeError for invalid inputs', () => {
    expect(() => caesarCipher(123, 3)).toThrow(TypeError);
    expect(() => caesarCipher(null, 3)).toThrow(TypeError);
    expect(() => caesarCipher('abc', '3')).toThrow(TypeError);
    expect(() => caesarCipher('abc', 1.5)).toThrow(TypeError);
    expect(() => caesarCipher('abc', NaN)).toThrow(TypeError);
  });
});
