/**
 * Regular expression utility functions for Advent of Code solutions
 */

/**
 * Match all occurrences of a regex and return as object
 * Expects regex with two capture groups: key and value
 * @param {RegExp} regex - Regular expression with capture groups
 * @param {string} str - String to match against
 * @returns {Object} Object with matched key-value pairs
 */
function matchAllAsObject(regex, str) {
    const matches = [...str.matchAll(regex)];
    return matches.reduce((acc, match) => ({...acc, [match[1]]: match[2]}), {});
}

/**
 * Extract all numbers from a string using regex
 * @param {string} str - String to extract from
 * @param {boolean} includeNegative - Whether to include negative numbers (default: true)
 * @returns {Array<number>} Array of numbers
 */
function extractAllNumbers(str, includeNegative = true) {
    const pattern = includeNegative ? /-?\d+/g : /\d+/g;
    const matches = str.match(pattern);
    return matches ? matches.map(n => +n) : [];
}

module.exports = {
    matchAllAsObject,
    extractAllNumbers
};
