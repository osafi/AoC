/**
 * Advent of Code Utility Library
 * 
 * A collection of commonly used functions for solving AoC problems.
 * Import individual modules or use this index for convenience.
 * 
 * Example usage:
 *   const { array, string } = require('../utils');
 *   const result = array.sum([1, 2, 3]);
 * 
 * Or import specific functions:
 *   const { sum, product } = require('../utils/array');
 */

const array = require('./array');
const string = require('./string');
const number = require('./number');
const regex = require('./regex');
const grid = require('./grid');

module.exports = {
    array,
    string,
    number,
    regex,
    grid
};
