const { sum, sorted } = require('../../utils/array');
const { lines } = require('../../utils/string');

const symbols = {'[': ']', '{': '}', '(': ')', '<': '>'};

const balance = (line) => {
    const stack = [];
    let illegalCharacter = undefined;
    for (const symbol of [...line]) {
        if (symbols[symbol]) {
            stack.push(symbol);
        } else if (symbol !== symbols[stack.pop()]) {
            illegalCharacter = symbol;
            break;
        }
    }
    return {stack, illegalCharacter};
};

const cost = {')': 3, ']': 57, '}': 1197, '>': 25137, '(': 1, '[': 2, '{': 3, '<': 4};

function part1(input) {
    return sum(lines(input).map(line => cost[balance(line).illegalCharacter] || 0));
}

function part2(input) {
    const scores = sorted(
        lines(input)
            .map(line => balance(line))
            .filter(({illegalCharacter}) => !illegalCharacter)
            .map(({stack}) =>
                stack.reverse()
                    .map(openSymbol => cost[openSymbol])
                    .reduce((cost, closingCost) => cost * 5 + closingCost, 0)
            ),
        (a, b) => a - b
    );

    return scores[Math.floor(scores.length / 2)];
}

module.exports = {part1, part2};