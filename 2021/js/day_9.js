const { product, sorted, includesArray } = require('../../utils/array');
const { toIntMatrix } = require('../../utils/string');
const { matrixIterator } = require('../../utils/grid');

function neighbors(matrix, x, y, outOfBoundsValue = Number.MAX_SAFE_INTEGER) {
    return {
        above: matrix[x][y - 1] ?? outOfBoundsValue,
        below: matrix[x][y + 1] ?? outOfBoundsValue,
        left: matrix[x - 1] ? matrix[x - 1][y] : outOfBoundsValue,
        right: matrix[x + 1] ? matrix[x + 1][y] : outOfBoundsValue,
    };
}

const isLowPoint = (value, neighbors) => Object.values(neighbors).every(neighbor => value < neighbor);

function findLowPoints(map) {
    const lowCoords = [];
    for (let [value, x, y] of matrixIterator(map)) {
        if (isLowPoint(value, neighbors(map, x, y))) lowCoords.push([x, y]);
    }
    return lowCoords;
}

function part1(input) {
    const map = toIntMatrix(input);
    return findLowPoints(map).reduce((acc, [x, y]) => acc + map[x][y] + 1, 0);
}

function findBasin(map, x, y, basin = []) {
    basin.push([x, y]);
    const {above, below, left, right} = neighbors(map, x, y);
    if (above < 9 && !includesArray(basin, [x, y - 1])) {
        findBasin(map, x, y - 1, basin);
    }
    if (below < 9 && !includesArray(basin, [x, y + 1])) {
        findBasin(map, x, y + 1, basin);
    }
    if (left < 9 && !includesArray(basin, [x - 1, y])) {
        findBasin(map, x - 1, y, basin);
    }
    if (right < 9 && !includesArray(basin, [x + 1, y])) {
        findBasin(map, x + 1, y, basin);
    }
    return basin;
}

function part2(input) {
    const map = toIntMatrix(input);
    const lowPoints = findLowPoints(map);
    return product(
        sorted(
            lowPoints.map(([x, y]) => findBasin(map, x, y).length),
            (a, b) => b - a
        ).slice(0, 3)
    );
}

module.exports = {part1, part2};