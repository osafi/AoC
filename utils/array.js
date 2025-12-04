/**
 * Array utility functions for Advent of Code solutions
 */

/**
 * Sum all elements in an array
 * @returns {number} Sum of all elements
 */
function sum(array) {
    return array.reduce((acc, val) => acc + val, 0);
}

/**
 * Multiply all elements in an array
 * @returns {number} Product of all elements
 */
function product(array) {
    return array.reduce((acc, val) => acc * val, 1);
}

/**
 * Count elements matching a predicate
 * @param {Array} array - The array to count from
 * @param {Function} predicate - Predicate function
 * @returns {number} Count of matching elements
 */
function count(array, predicate) {
    return array.filter(predicate).length;
}

/**
 * Generate all combinations of specified length from array
 * @param {Array} array - Source array
 * @param {number} comboLength - Length of combinations
 * @returns {Array<Array>} Array of combinations
 */
function combinations(array, comboLength) {
    function choose(arr, comboLengthRemaining, accumulation = []) {
        if (comboLengthRemaining === 0) return [accumulation];
        return arr.flatMap((element, index) =>
            choose(arr.slice(index + 1), comboLengthRemaining - 1, [...accumulation, element])
        );
    }
    return choose(array, comboLength);
}

/**
 * Find intersection of multiple arrays
 * @param {...Array} arrays - Arrays to intersect
 * @returns {Array} Intersection of all arrays
 */
function intersect(...arrays) {
    return arrays.reduce((p, c) => p.filter(e => c.includes(e)));
}

/**
 * Create sliding windows of specified size
 * @param {Array} array - Source array
 * @param {number} size - Window size
 * @returns {Array<Array>} Array of windows
 */
function windowed(array, size) {
    return Array.from(
        {length: array.length - (size - 1)},
        (_, index) => array.slice(index, index + size)
    );
}

/**
 * Split array into chunks of specified size
 * @param {Array} array - Source array
 * @param {number} size - Chunk size
 * @returns {Array<Array>} Array of chunks
 */
function chunked(array, size) {
    return Array.from(
        {length: Math.ceil(array.length / size)},
        (_, index) => array.slice(index * size, index * size + size)
    );
}

/**
 * Transpose a 2D array (swap rows and columns)
 * @param {Array<Array>} matrix - 2D array to transpose
 * @returns {Array<Array>} Transposed array
 */
function transpose(matrix) {
    return matrix[0].map((_, colIndex) => matrix.map(row => row[colIndex]));
}

/**
 * Calculate average of array elements
 * @param {Array<number>} array - Array of numbers
 * @returns {number} Average value
 */
function average(array) {
    return array.reduce((acc, val) => acc + Number(val), 0) / array.length;
}

/**
 * Return a sorted copy of array without mutating original
 * @param {Array} array - Array to sort
 * @param {Function} compareFn - Optional comparison function
 * @returns {Array} Sorted copy
 */
function sorted(array, compareFn) {
    let tmp = [...array];
    tmp.sort(compareFn);
    return tmp;
}

/**
 * Find minimum value in array
 * @param {Array<number>} array - Array of numbers
 * @returns {number} Minimum value
 */
function min(array) {
    return array.reduce((acc, val) => Math.min(acc, val));
}

/**
 * Find maximum value in array
 * @param {Array<number>} array - Array of numbers
 * @returns {number} Maximum value
 */
function max(array) {
    return array.reduce((acc, val) => Math.max(acc, val), Number.MIN_SAFE_INTEGER);
}

/**
 * Check if array of arrays includes a specific array (deep comparison)
 * @param {Array<Array>} arrayOfArrays - Array of arrays
 * @param {Array} targetArray - Array to find
 * @returns {boolean} True if found
 */
function includesArray(arrayOfArrays, targetArray) {
    return arrayOfArrays.some((arr) => {
        if (arr.length !== targetArray.length) return false;
        return arr.every((value, i) => value === targetArray[i]);
    });
}

/**
 * Recursively convert array elements to numbers
 * @param {Array} array - Array to convert
 * @returns {Array} Array with all elements converted to numbers
 */
function toNum(array) {
    return array.map(i => i.constructor === Array ? toNum(i) : Number(i));
}

module.exports = {
    sum,
    product,
    count,
    combinations,
    intersect,
    windowed,
    chunked,
    transpose,
    average,
    sorted,
    min,
    max,
    includesArray,
    toNum
};
