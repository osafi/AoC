const { sum } = require('../../utils/array');
const { range } = require('../../utils/number');

function solve(input, moveCost) {
    const crabPositions = input.split(",").map(i => +i);
    const minPosition = Math.min(...crabPositions);
    const maxPosition = Math.max(...crabPositions);

    let bestCost = Number.MAX_SAFE_INTEGER;
    for (let targetPosition of range(minPosition, maxPosition)) {
        const cost = sum(crabPositions.map(crabPosition => moveCost(crabPosition, targetPosition)));
        if (cost < bestCost) {
            bestCost = cost;
        }
    }

    return bestCost;
}

function part1(input) {
    return solve(input, (crabPosition, targetPosition) => Math.abs(crabPosition - targetPosition));
}

function part2(input) {
    return solve(input, (crabPosition, targetPosition) => {
        const positionsToMove = Math.abs(crabPosition - targetPosition);
        return (positionsToMove * (positionsToMove + 1)) / 2; //nth triangle
    });
}

module.exports = {part1, part2};