const { sum, product, combinations } = require('../../utils/array');
const { splitAsNumbers } = require('../../utils/string');

function part1(input) {
    const numbers = splitAsNumbers(input);
    return product(combinations(numbers, 2).find((tuple) => sum(tuple) === 2020));
}

function part2(input) {
    const numbers = splitAsNumbers(input);
    return product(combinations(numbers, 3).find((tuple) => sum(tuple) === 2020));
}

module.exports = {part1, part2};