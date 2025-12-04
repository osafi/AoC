const { sum } = require('../../utils/array');
const { lines } = require('../../utils/string');

function findAll(inputLines, regex) {
  return inputLines.flatMap((l, lineNum) => 
    [...l.matchAll(regex)].map(match => ({
      part: Number(match[0]),
      start: match.index,
      end: match.index + match[0].length,
      line: lineNum,
    }))
  );
}

function isAdjacent(match1, match2) {
  return match1.start <= match2.end &&
    match1.end >= match2.start &&
    Math.abs(match1.line - match2.line) <= 1;
}

function part1(input) {
  const inputLines = lines(input);
  const partNumbers = findAll(inputLines, /\d+/g);
  const symbols = findAll(inputLines, /[^.\d]/g);

  return sum(
    partNumbers
      .filter(partNum => symbols.some(symbol => isAdjacent(partNum, symbol)))
      .map(partNum => partNum.part)
  );
}

function part2(input) {
  const inputLines = lines(input);
  const partNumbers = findAll(inputLines, /\d+/g);
  const gears = findAll(inputLines, /\*/g);

  return sum(
    gears.map(gear => {
      const adjacentNums = partNumbers.filter(part => isAdjacent(gear, part));
      return adjacentNums.length === 2 ? adjacentNums[0].part * adjacentNums[1].part : 0;
    })
  );
}

module.exports = {part1, part2};