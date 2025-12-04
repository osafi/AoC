const { sum, min } = require('../../utils/array');
const { lines } = require('../../utils/string');

function calculateDirectorySizes(input) {
  const dirSizes = {};
  const cwd = [];

  for (const line of lines(input)) {
    if (line.startsWith("$ ls") || line.startsWith("dir")) {
      continue;
    }
    if (line.startsWith("$ cd")) {
      const dir = line.split(" ")[2];
      if (dir === "..") {
        cwd.pop();
      } else {
        cwd.push(dir);
      }
    } else {
      const fileSize = Number(line.split(" ")[0]);
      for (let i = cwd.length; i > 0; i--) {
        const dirToUpdate = cwd.slice(0, i);
        dirSizes[dirToUpdate] = fileSize + (dirSizes[dirToUpdate] ?? 0);
      }
    }
  }

  return dirSizes;
}

function part1(input) {
  const dirSizes = calculateDirectorySizes(input);
  return sum(Object.values(dirSizes).filter(dirSize => dirSize < 100000));
}

function part2(input) {
  const dirSizes = calculateDirectorySizes(input);
  const spaceAvailable = 70000000 - dirSizes['/'];
  const spaceNeeded = 30000000 - spaceAvailable;
  return min(Object.values(dirSizes).filter(dirSize => dirSize >= spaceNeeded));
}

module.exports = {part1, part2};