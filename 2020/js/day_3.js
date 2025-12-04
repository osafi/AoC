const { count, product } = require('../../utils/array');

function treeEncounters(map, slope) {
    const input = map.split('\n')
        .map(r => Array.from(r));

    const mapHeight = input.length;
    const mapWidth = input[0].length;
    const [slopeX, slopeY] = slope;

    return count(
        Array.from({length: mapHeight / slopeY})
            .map((_, i) => input[i * slopeY][(i * slopeX) % mapWidth]),
        symbol => symbol === '#'
    );
}

function part1(input) {
    return treeEncounters(input, [3, 1]);
}

function part2(input) {
    const slopes = [[1, 1], [3, 1], [5, 1], [7, 1], [1, 2]];
    return product(slopes.map(s => treeEncounters(input, s)));
}

module.exports = {part1, part2};