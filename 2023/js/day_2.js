const { sum } = require('../../utils/array');
const { lines } = require('../../utils/string');

const limits = {
  red: 12,
  blue: 14,
  green: 13,
};

function maxForColor(line, color) {
  const matches = [...line.matchAll(new RegExp(`(\\d+) ${color}`, "g"))];
  return Math.max(...matches.map(m => Number(m[1])));
}

function part1(input) {
  return sum(
    lines(input)
      .filter(l => 
        maxForColor(l, 'red') <= limits['red'] &&
        maxForColor(l, 'blue') <= limits['blue'] &&
        maxForColor(l, 'green') <= limits['green']
      )
      .map(l => Number(l.split(":")[0].split(" ")[1]))
  );
}

function part2(input) {
  return sum(
    lines(input)
      .map(l => maxForColor(l, 'red') * maxForColor(l, 'blue') * maxForColor(l, 'green'))
  );
}

module.exports = {part1, part2};