const { sum } = require('../../utils/array');
const { splitAsNumbers, paragraphs } = require('../../utils/string');

function calculateSortedTotalCaloriesPerElf(input) {
    const inventories = paragraphs(input);
    const summedInventories = inventories.map(i => sum(splitAsNumbers(i)));
    return summedInventories.sort((a, b) => b - a);
}

function part1(input) {
    return calculateSortedTotalCaloriesPerElf(input)[0];
}

function part2(input) {
    const totalCalByElf = calculateSortedTotalCaloriesPerElf(input);
    return sum(totalCalByElf.slice(0, 3));
}

module.exports = {part1, part2};