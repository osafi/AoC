const { count } = require('../../utils/array');
const { charCount } = require('../../utils/string');

const rowFormat = /^(\d+)-(\d+) ([a-z]): ([a-z]+)$/gm

function part1(input) {
    return count([...input.matchAll(rowFormat)], ([_, min, max, character, pass]) => {
        const occurrences = charCount(pass, character);
        return +min <= occurrences && occurrences <= +max;
    });
}

function part2(input) {
    return count([...input.matchAll(rowFormat)], ([_, pos1, pos2, character, pass]) => {
        return pass.charAt(pos1 - 1) === character ^ pass.charAt(pos2 - 1) === character;
    });
}

module.exports = {part1, part2};