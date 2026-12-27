function assertValidOperands(a, b) {
  if (
    typeof a !== 'number' ||
    typeof b !== 'number' ||
    !Number.isFinite(a) ||
    !Number.isFinite(b)
  ) {
    throw new TypeError('Operands must be finite numbers');
  }
}

function normalizeZero(value) {
  return Object.is(value, -0) ? 0 : value;
}

/**
 * Basic arithmetic calculator with input validation.
 */
export const calculator = {
  add(a, b) {
    assertValidOperands(a, b);
    return normalizeZero(a + b);
  },

  subtract(a, b) {
    assertValidOperands(a, b);
    return normalizeZero(a - b);
  },

  divide(a, b) {
    assertValidOperands(a, b);
    if (b === 0) {
      throw new RangeError('Cannot divide by zero');
    }
    return normalizeZero(a / b);
  },

  multiply(a, b) {
    assertValidOperands(a, b);
    return normalizeZero(a * b);
  },
};
