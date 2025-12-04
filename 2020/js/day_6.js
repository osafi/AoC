const { sum } = require('../../utils/array');
const { letterFrequency, paragraphs, lines } = require('../../utils/string');

function part1(input) {
    return sum(
        paragraphs(input)
            .map(s => s.replaceAll("\n", ""))
            .map(s => letterFrequency(s))
            .map(s => Object.keys(s).length)
    );
}

function part2(input) {
    return sum(
        paragraphs(input)
            .map(s => lines(s).map(s => Array.from(s)))
            .map(s => s.reduce((a, b) => a.filter(c => b.includes(c))))
            .map(s => s.length)
    );
}

module.exports = {part1, part2};