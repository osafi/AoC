const { windowed, count, sum } = require('../../utils/array');
const { splitAsNumbers } = require('../../utils/string');

function part1(input) {
    return count(windowed(splitAsNumbers(input), 2), ([a, b]) => a < b);
}

function part2(input) {
    return count(
        windowed(windowed(splitAsNumbers(input), 3).map(sum), 2),
        ([a, b]) => a < b
    );
}

module.exports = {part1, part2};