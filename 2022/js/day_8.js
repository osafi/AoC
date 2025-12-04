const { max, transpose } = require('../../utils/array');
const { toIntMatrix } = require('../../utils/string');
const { matrixIterator } = require('../../utils/grid');
const { range } = require('../../utils/number');

Array.matrix = function (rows, columns, fillValue = 0) {
  return Array(rows).fill(0).map(e => Array(columns).fill(0).map(_ => fillValue));
};

function part1(input) {
  const treeHeights = toIntMatrix(input);

  let visibleCount = 0;
  for (let [value, x, y] of matrixIterator(treeHeights)) {
    const maxLeft = max(treeHeights.slice(0, x).map(r => r[y]));
    const maxRight = max(treeHeights.slice(x + 1).map(r => r[y]));
    const maxAbove = max(treeHeights[x].slice(0, y));
    const maxBelow = max(treeHeights[x].slice(y + 1));
    if (value > Math.min(maxLeft, maxRight, maxAbove, maxBelow)) {
      visibleCount++;
    }
  }

  return visibleCount;
}

function part2(input) {
  const treeHeights = toIntMatrix(input);

  let maxScore = 0;

  for (let [value, x, y] of matrixIterator(treeHeights, 1, 1)) {
    let visibleLeft = 0;
    for (let lx of range(x - 1, -1, -1)) {
      visibleLeft++;
      if (value <= treeHeights[lx][y]) {
        break;
      }
    }

    let visibleRight = 0;
    for (let rx of range(x + 1, treeHeights.length)) {
      visibleRight++;
      if (value <= treeHeights[rx][y]) {
        break;
      }
    }

    let visibleAbove = 0;
    for (let ay of range(y - 1, -1, -1)) {
      visibleAbove++;
      if (value <= treeHeights[x][ay]) {
        break;
      }
    }

    let visibleBelow = 0;
    for (let by of range(y + 1, treeHeights[x].length)) {
      visibleBelow++;
      if (value <= treeHeights[x][by]) {
        break;
      }
    }

    maxScore = Math.max(maxScore, visibleLeft * visibleRight * visibleAbove * visibleBelow);
  }

  return maxScore;
}

module.exports = {part1, part2};