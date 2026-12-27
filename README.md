# JavaScript Testing Practice

A unit testing practice project built with JavaScript (ES6 modules), Jest, Babel, and npm as part of [The Odin Project](https://www.theodinproject.com/) curriculum.

## Project Structure

```text
.
├── assets/
│   └── test-results.png
├── src/
│   ├── analyzeArray.js
│   ├── caesarCipher.js
│   ├── calculator.js
│   ├── capitalize.js
│   └── reverseString.js
├── tests/
│   ├── analyzeArray.test.js
│   ├── caesarCipher.test.js
│   ├── calculator.test.js
│   ├── capitalize.test.js
│   └── reverseString.test.js
├── babel.config.json
├── jest.config.json
├── package.json
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm

## Installation

Install the development dependencies (Jest and Babel):

```bash
npm install
```

## Running Tests

Run the full Jest test suite:

```bash
npm test
```

Run tests in watch mode during development:

```bash
npm run test:watch
```

Run tests with a code coverage report:

```bash
npm run test:coverage
```

### Test Results

![Jest Test Suite and Coverage Results](assets/test-results.png)

## Implemented Utilities & Error Handling

- **`capitalize(str)`** ([src/capitalize.js](src/capitalize.js))
  - Capitalizes the first character of `str` while preserving the remaining characters.
  - Returns `''` for empty strings.
  - Throws `TypeError` if `str` is not a string.

- **`reverseString(str)`** ([src/reverseString.js](src/reverseString.js))
  - Reverses the characters of `str` (handling multi-byte Unicode characters safely).
  - Throws `TypeError` if `str` is not a string.

- **`calculator`** ([src/calculator.js](src/calculator.js))
  - Provides `add(a, b)`, `subtract(a, b)`, `divide(a, b)`, and `multiply(a, b)`.
  - Throws `TypeError` if either operand is not a finite number.
  - Throws `RangeError` (`Cannot divide by zero`) when dividing by `0`.

- **`caesarCipher(str, shift)`** ([src/caesarCipher.js](src/caesarCipher.js))
  - Shifts alphabetical characters by `shift`, wrapping around `A–Z` and `a–z` while preserving case, spaces, numbers, punctuation, and special characters.
  - Supports positive shifts, negative shifts, and shifts with magnitude greater than `26`.
  - Throws `TypeError` if `str` is not a string or `shift` is not an integer.

- **`analyzeArray(numbers)`** ([src/analyzeArray.js](src/analyzeArray.js))
  - Returns `{ average, min, max, length }` for a non-empty array of finite numbers.
  - Throws `Error` (`Cannot analyze an empty array`) for empty arrays.
  - Throws `TypeError` if the input is not an array or contains non-finite numbers.
