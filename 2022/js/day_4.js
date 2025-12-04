const { count, toNum } = require('../../utils/array');
const { recursiveSplit } = require('../../utils/string');

function part1(input) {
    return count(
        toNum(recursiveSplit(input, "\n", ",", "-")),
        ([[s1, e1], [s2, e2]]) => (s1 <= s2 && e1 >= e2) || (s2 <= s1 && e2 >= e1)
    );
}

function part2(input) {
    return count(
        toNum(recursiveSplit(input, "\n", ",", "-")),
        ([[s1, e1], [s2, e2]]) => (s1 >= s2 && s1 <= e2) || (s2 >= s1 && s2 <= e1)
    );
}

module.exports = {part1, part2};