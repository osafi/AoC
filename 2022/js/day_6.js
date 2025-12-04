const { windowed } = require('../../utils/array');

function markerLocation(input, distinctCharacterLength) {
  return distinctCharacterLength +
    windowed([...input], distinctCharacterLength)
      .map(l => new Set(l))
      .findIndex(s => s.size === distinctCharacterLength);
}

function part1(input) {
  return markerLocation(input, 4);
}

function part2(input) {
  return markerLocation(input, 14);
}

module.exports = {part1, part2};