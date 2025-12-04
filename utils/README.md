# Advent of Code Utility Library

A collection of reusable utility functions extracted from common patterns across AoC solutions (2020-2024).

## Modules

### Array Utilities (`array.js`)

Functions for array manipulation and calculation:

- **`sum(array)`** - Sum all elements
- **`product(array)`** - Multiply all elements
- **`count(array, predicate)`** - Count elements matching predicate
- **`combinations(array, length)`** - Generate combinations of specified length
- **`intersect(...arrays)`** - Find intersection of multiple arrays
- **`windowed(array, size)`** - Create sliding windows
- **`chunked(array, size)`** - Split into equal-sized chunks
- **`transpose(matrix)`** - Transpose 2D array
- **`average(array)`** - Calculate average
- **`sorted(array, compareFn)`** - Return sorted copy (non-mutating)
- **`min(array)`** - Find minimum value
- **`max(array)`** - Find maximum value
- **`includesArray(arrayOfArrays, targetArray)`** - Deep array comparison
- **`toNum(array)`** - Recursively convert to numbers

### String Utilities (`string.js`)

Functions for string parsing and manipulation:

- **`splitAsNumbers(str, delimiter)`** - Split and convert to numbers
- **`extractNumbers(str)`** - Extract single number from string
- **`extractNumbersMultiLine(str, lineDelimiter)`** - Extract numbers per line
- **`toIntMatrix(str)`** - Convert to 2D integer matrix
- **`charCount(str, character)`** - Count character occurrences
- **`letterFrequency(str)`** - Get letter frequency map
- **`numberOfLettersInCommon(str1, str2)`** - Count common letters
- **`isLowercase(str)`** - Check if lowercase
- **`recursiveSplit(str, ...delimiters)`** - Split by multiple delimiters
- **`lines(input)`** - Split by newlines
- **`paragraphs(input)`** - Split by double newlines

### Number Utilities (`number.js`)

Functions for number operations:

- **`inRange(numberish, begin, end)`** - Check if in range (inclusive)
- **`range(start, stop, step)`** - Generator for number ranges
- **`parseIntBase(str, base)`** - Parse integer with base

### RegExp Utilities (`regex.js`)

Functions for regex operations:

- **`matchAllAsObject(regex, str)`** - Match all and return as key-value object
- **`extractAllNumbers(str, includeNegative)`** - Extract all numbers from string

### Grid Utilities (`grid.js`)

Functions for 2D grid/matrix operations:

- **`matrixIterator(matrix, xOffset, yOffset)`** - Iterator for matrix traversal
- **`parseCharGrid(input)`** - Parse to 2D character array
- **`parseIntGrid(input)`** - Parse to 2D integer array
- **`getAdjacent4(grid, x, y)`** - Get 4-directional neighbors
- **`getAdjacent8(grid, x, y)`** - Get 8-directional neighbors (with diagonals)
- **`manhattanDistance(x1, y1, x2, y2)`** - Calculate Manhattan distance

## Usage

### Import Entire Modules

```javascript
const { array, string } = require('../utils');

const result = array.sum([1, 2, 3, 4]);
const nums = string.splitAsNumbers("1\n2\n3");
```

### Import Specific Functions

```javascript
const { sum, product } = require('../utils/array');
const { lines, paragraphs } = require('../utils/string');

const total = sum([1, 2, 3]);
const inputLines = lines(input);
```

## Examples

### Array Operations

```javascript
const { sum, combinations, windowed } = require('../utils/array');

// Sum array
sum([1, 2, 3, 4]); // 10

// Find combinations
combinations([1, 2, 3, 4], 2); // [[1,2], [1,3], [1,4], [2,3], [2,4], [3,4]]

// Create sliding windows
windowed([1, 2, 3, 4], 2); // [[1,2], [2,3], [3,4]]
```

### String Parsing

```javascript
const { splitAsNumbers, lines, extractNumbersMultiLine } = require('../utils/string');

// Split and convert to numbers
splitAsNumbers("1\n2\n3"); // [1, 2, 3]

// Extract numbers from each line
extractNumbersMultiLine("x: 1, y: 2\nx: 3, y: 4"); // [[1, 2], [3, 4]]
```

### Grid Operations

```javascript
const { matrixIterator, getAdjacent4 } = require('../utils/grid');

const grid = [[1, 2], [3, 4]];

// Iterate over matrix
for (let [value, x, y] of matrixIterator(grid)) {
  console.log(`grid[${x}][${y}] = ${value}`);
}

// Get neighbors
const neighbors = getAdjacent4(grid, 0, 0); // [[2, 0, 1], [3, 1, 0]]
```

## Migration from Prototype Extensions

Previous code using prototype extensions:

```javascript
// Old way
Array.prototype.sum = function() { ... };
[1, 2, 3].sum();
```

New way using utilities:

```javascript
// New way
const { sum } = require('../utils/array');
sum([1, 2, 3]);
```

This approach:
- ✅ Avoids polluting built-in prototypes
- ✅ Makes dependencies explicit
- ✅ Easier to test and maintain
- ✅ Better IDE autocomplete support
