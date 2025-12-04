const { intersect, sum } = require('../../utils/array');
const { lines } = require('../../utils/string');

function parseCard(line) {
    const parts = line.split(":");
    const numbers = parts[1].split("|");
    const winningNums = [...numbers[0].matchAll(/\d+/g)].map(([n]) => +n);
    const haveNums = [...numbers[1].matchAll(/\d+/g)].map(([n]) => +n);
    return { winningNums, haveNums };
}

function calculateCardScore({ winningNums, haveNums }) {
    const matchingNums = intersect(winningNums, haveNums);
    return matchingNums.length === 0 ? 0 : Math.pow(2, matchingNums.length - 1);
}

function part1(input) {
    return sum(lines(input).map(parseCard).map(calculateCardScore));
}

function part2(input) {
    const inputLines = lines(input);
    const cardCounts = new Array(inputLines.length).fill(1);

    inputLines
        .map(parseCard)
        .map(({ winningNums, haveNums }) => intersect(winningNums, haveNums).length)
        .forEach((copies, currentCardIndex) => {
            for (let i = 1; i <= copies; i++) {
                cardCounts[currentCardIndex + i] += cardCounts[currentCardIndex];
            }
        });

    return sum(cardCounts);
}

module.exports = {part1, part2};