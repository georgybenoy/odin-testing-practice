/**
 * Analyzes an array of numbers and returns summary statistics.
 *
 * @param {number[]} numbers - Non-empty array of finite numbers.
 * @returns {{ average: number, min: number, max: number, length: number }}
 * @throws {TypeError} If input is not an array or contains non-finite numbers.
 * @throws {Error} If the array is empty.
 */
export function analyzeArray(numbers) {
  if (!Array.isArray(numbers)) {
    throw new TypeError('Expected an array of numbers');
  }

  if (numbers.length === 0) {
    throw new Error('Cannot analyze an empty array');
  }

  let sum = 0;
  let min = numbers[0];
  let max = numbers[0];

  for (const value of numbers) {
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      throw new TypeError('Array must contain only finite numbers');
    }
    sum += value;
    if (value < min) min = value;
    if (value > max) max = value;
  }

  return {
    average: sum / numbers.length,
    min,
    max,
    length: numbers.length,
  };
}
