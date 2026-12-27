import { analyzeArray } from '../src/analyzeArray.js';

describe('analyzeArray', () => {
  test('analyzes a standard array of positive integers', () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });

  test('handles a single-element array', () => {
    expect(analyzeArray([42])).toEqual({
      average: 42,
      min: 42,
      max: 42,
      length: 1,
    });
  });

  test('handles arrays with identical values', () => {
    expect(analyzeArray([5, 5, 5, 5])).toEqual({
      average: 5,
      min: 5,
      max: 5,
      length: 4,
    });
  });

  test('handles negative numbers and zero', () => {
    expect(analyzeArray([-10, -3, -7, -1])).toEqual({
      average: -5.25,
      min: -10,
      max: -1,
      length: 4,
    });

    expect(analyzeArray([10, -5, 0, 3, -12])).toEqual({
      average: -0.8,
      min: -12,
      max: 10,
      length: 5,
    });
  });

  test('handles decimal numbers', () => {
    const result = analyzeArray([1.5, 2.5, 3.5]);
    expect(result.average).toBeCloseTo(2.5);
    expect(result.min).toBe(1.5);
    expect(result.max).toBe(3.5);
    expect(result.length).toBe(3);

    const floatResult = analyzeArray([0.1, 0.2]);
    expect(floatResult.average).toBeCloseTo(0.15);
    expect(floatResult.min).toBe(0.1);
    expect(floatResult.max).toBe(0.2);
    expect(floatResult.length).toBe(2);
  });

  test('throws an error for empty arrays', () => {
    expect(() => analyzeArray([])).toThrow('Cannot analyze an empty array');
  });

  test('throws TypeError for non-array inputs or non-finite elements', () => {
    expect(() => analyzeArray('not an array')).toThrow(TypeError);
    expect(() => analyzeArray(null)).toThrow(TypeError);
    expect(() => analyzeArray([1, '2', 3])).toThrow(TypeError);
    expect(() => analyzeArray([1, NaN, 3])).toThrow(TypeError);
    expect(() => analyzeArray([1, Infinity])).toThrow(TypeError);
  });
});
