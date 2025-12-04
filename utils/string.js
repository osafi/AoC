/**
 * String utility functions for Advent of Code solutions
 */

/**
 * Split string by delimiter and convert all parts to numbers
 * @param {string} str - String to split
 * @param {string} delimiter - Delimiter (default: "\n")
 * @returns {Array<number>} Array of numbers
 */
function splitAsNumbers(str, delimiter = "\n") {
    return str.split(delimiter).map(n => +n);
}

/**
 * Extract all numbers from string (simple version - removes non-digits)
 * @param {string} str - String to extract from
 * @returns {number} Extracted number
 */
function extractNumbers(str) {
    return Number(str.replaceAll(/[^0-9]/g, ''));
}

/**
 * Extract all numbers from multi-line string (advanced version)
 * @param {string} str - String to extract from
 * @param {string} lineDelimiter - Line delimiter (default: "\n")
 * @returns {Array<Array<number>>} 2D array of numbers per line
 */
function extractNumbersMultiLine(str, lineDelimiter = "\n") {
    return str.split(lineDelimiter).map(line => {
        const matches = line.match(/-?\d+/g);
        return matches ? matches.map(i => +i) : [];
    });
}

/**
 * Convert string to 2D integer matrix
 * Splits by newlines, then by characters, converting each to integer
 * @param {string} str - String to convert
 * @returns {Array<Array<number>>} 2D integer matrix (transposed)
 */
function toIntMatrix(str) {
    const { transpose } = require('./array');
    const parsed = str.split("\n").map(s => s.split("").map(s => +s));
    return transpose(parsed);
}

/**
 * Count occurrences of a character in string
 * @param {string} str - String to search in
 * @param {string} character - Character to count
 * @returns {number} Number of occurrences
 */
function charCount(str, character) {
    return (str.match(new RegExp(character, "g")) || []).length;
}

/**
 * Get frequency map of all letters in string
 * @param {string} str - String to analyze
 * @returns {Object} Object mapping letters to their frequencies
 */
function letterFrequency(str) {
    return Array.from(str).reduce((acc, letter) => (acc[letter] = -~acc[letter], acc), {});
}

/**
 * Count number of letters in common between two strings
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {number} Number of common letters
 */
function numberOfLettersInCommon(str1, str2) {
    const otherAsSet = new Set([...str2]);
    return new Set([...str1].filter(x => otherAsSet.has(x))).size;
}

/**
 * Check if string is lowercase
 * @param {string} str - String to check
 * @returns {boolean} True if lowercase
 */
function isLowercase(str) {
    return str.toLowerCase() === String(str);
}

/**
 * Recursively split string by multiple delimiters
 * @param {string} str - String to split
 * @param {...string} delimiters - Delimiters to split by (in order)
 * @returns {Array|string} Recursively split array or original string
 */
function recursiveSplit(str, ...delimiters) {
    const [delimiter, ...rest] = delimiters;
    if (typeof delimiter === 'string') {
        return str.split(delimiter).map(s => recursiveSplit(s, ...rest));
    }
    return str;
}

/**
 * Split input string by newlines (common pattern)
 * @param {string} input - Input string
 * @returns {Array<string>} Array of lines
 */
function lines(input) {
    return input.split("\n");
}

/**
 * Split input string by double newlines (for paragraph-style inputs)
 * @param {string} input - Input string
 * @returns {Array<string>} Array of paragraphs
 */
function paragraphs(input) {
    return input.split("\n\n");
}

module.exports = {
    splitAsNumbers,
    extractNumbers,
    extractNumbersMultiLine,
    toIntMatrix,
    charCount,
    letterFrequency,
    numberOfLettersInCommon,
    isLowercase,
    recursiveSplit,
    lines,
    paragraphs
};
