import { calculator } from '../src/calculator.js';

describe('calculator', () => {
  describe('add', () => {
    test('adds positive numbers', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    test('adds negative numbers', () => {
      expect(calculator.add(-4, -6)).toBe(-10);
      expect(calculator.add(-4, 10)).toBe(6);
    });

    test('adds decimal numbers', () => {
      expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3);
      expect(calculator.add(-1.5, 2.25)).toBeCloseTo(0.75);
    });

    test('adds with zero', () => {
      expect(calculator.add(0, 5)).toBe(5);
      expect(calculator.add(-5, 0)).toBe(-5);
      expect(calculator.add(0, 0)).toBe(0);
    });
  });

  describe('subtract', () => {
    test('subtracts positive numbers', () => {
      expect(calculator.subtract(10, 4)).toBe(6);
      expect(calculator.subtract(4, 10)).toBe(-6);
    });

    test('subtracts negative numbers', () => {
      expect(calculator.subtract(-5, -3)).toBe(-2);
      expect(calculator.subtract(-5, 3)).toBe(-8);
    });

    test('subtracts decimal numbers', () => {
      expect(calculator.subtract(5.5, 2.2)).toBeCloseTo(3.3);
    });

    test('subtracts with zero', () => {
      expect(calculator.subtract(7, 0)).toBe(7);
      expect(calculator.subtract(0, 7)).toBe(-7);
      expect(calculator.subtract(0, 0)).toBe(0);
    });
  });

  describe('multiply', () => {
    test('multiplies positive numbers', () => {
      expect(calculator.multiply(6, 7)).toBe(42);
    });

    test('multiplies negative numbers', () => {
      expect(calculator.multiply(-6, 7)).toBe(-42);
      expect(calculator.multiply(-6, -7)).toBe(42);
    });

    test('multiplies decimal numbers', () => {
      expect(calculator.multiply(1.5, 2.5)).toBeCloseTo(3.75);
    });

    test('multiplies with zero', () => {
      expect(calculator.multiply(10, 0)).toBe(0);
      expect(calculator.multiply(-10, 0)).toBe(0);
      expect(calculator.multiply(0, 0)).toBe(0);
    });
  });

  describe('divide', () => {
    test('divides positive numbers', () => {
      expect(calculator.divide(20, 4)).toBe(5);
    });

    test('divides negative numbers', () => {
      expect(calculator.divide(-20, 4)).toBe(-5);
      expect(calculator.divide(-20, -4)).toBe(5);
    });

    test('divides decimal numbers', () => {
      expect(calculator.divide(7.5, 2.5)).toBeCloseTo(3);
      expect(calculator.divide(1, 3)).toBeCloseTo(0.3333, 4);
    });

    test('divides zero by a non-zero number', () => {
      expect(calculator.divide(0, 5)).toBe(0);
      expect(calculator.divide(0, -5)).toBe(0);
    });

    test('throws an error when dividing by zero', () => {
      expect(() => calculator.divide(10, 0)).toThrow(RangeError);
      expect(() => calculator.divide(-10, 0)).toThrow('Cannot divide by zero');
      expect(() => calculator.divide(0, 0)).toThrow('Cannot divide by zero');
    });
  });

  describe('invalid inputs', () => {
    test('throws TypeError for non-numeric or non-finite operands', () => {
      expect(() => calculator.add('2', 3)).toThrow(TypeError);
      expect(() => calculator.subtract(2, null)).toThrow(TypeError);
      expect(() => calculator.multiply(NaN, 3)).toThrow(TypeError);
      expect(() => calculator.divide(10, Infinity)).toThrow(TypeError);
    });
  });
});
