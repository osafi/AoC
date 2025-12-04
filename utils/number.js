/**
 * Number utility functions for Advent of Code solutions
 */

/**
 * Check if a number is within a range (inclusive)
 * @param {number|string} numberish - Value to check (will be converted to number)
 * @param {number} beginInclusive - Start of range (inclusive)
 * @param {number} endInclusive - End of range (inclusive)
 * @returns {boolean} True if in range
 */
function inRange(numberish, beginInclusive, endInclusive) {
    return beginInclusive <= Number(numberish) && Number(numberish) <= endInclusive;
}

/**
 * Generate a range of numbers (generator function)
 * @param {number} start - Start value (or stop if only one arg)
 * @param {number} stop - Stop value (exclusive)
 * @param {number} step - Step size (default: 1)
 * @yields {number} Next number in range
 */
function* range(start, stop, step = 1) {
    if (stop == null) {
        stop = start;
        start = 0;
    }
    for (let i = start; step > 0 ? i < stop : i > stop; i += step) {
        yield i;
    }
}

/**
 * Parse integer with specified base (convenience wrapper)
 * @param {string} str - String to parse
 * @param {number} base - Base for parsing (default: 10)
 * @returns {number} Parsed integer
 */
function parseIntBase(str, base = 10) {
    return parseInt(str, base);
}

module.exports = {
    inRange,
    range,
    parseIntBase
};
