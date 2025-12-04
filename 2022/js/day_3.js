const { sum, chunked } = require('../../utils/array');
const { lines, isLowercase } = require('../../utils/string');

function part1(input) {
    const inputLines = lines(input);
    
    const commonCharPerLine = inputLines.map(line => {
        const [firstHalfChars, secondHalfChars] = chunked([...line], line.length / 2);
        return firstHalfChars.find(c => secondHalfChars.includes(c));
    });
    
    return sum(commonCharPerLine.map(toPriority));
}

function part2(input) {
    const inputLines = lines(input);
    const groups = chunked(inputLines, 3);
    
    const commonCharPerGroup = groups.map(group => {
        const [first, second, third] = group;
        return [...first].find(c => second.includes(c) && third.includes(c));
    });
    
    return sum(commonCharPerGroup.map(toPriority));
}

function toPriority(char) {
    const charCode = char.charCodeAt(0);
    if (isLowercase(char)) {
        return charCode - 'a'.charCodeAt(0) + 1;
    } else {
        return charCode - 'A'.charCodeAt(0) + 27;
    }
}

module.exports = {part1, part2};