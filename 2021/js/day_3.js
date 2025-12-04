const { transpose, average } = require('../../utils/array');
const { lines } = require('../../utils/string');

function commonBits(binaryStrings) {
    return transpose(binaryStrings.map(b => [...b]))
        .map(p => Math.round(average(p)));
}

function part1(input) {
    const gammaBits = commonBits(lines(input));
    const epsilonBits = gammaBits.map(b => b ^ 1);
    return parseInt(gammaBits.join(""), 2) * parseInt(epsilonBits.join(""), 2);
}

function part2(input) {
    let position = 0;
    let oxyPool = lines(input);
    while (oxyPool.length > 1) {
        const commonBit = commonBits(oxyPool)[position];
        oxyPool = oxyPool.filter(b => +b.charAt(position) === commonBit);
        position++;
    }

    position = 0;
    let c02Pool = lines(input);
    while (c02Pool.length > 1) {
        const commonBit = commonBits(c02Pool)[position];
        c02Pool = c02Pool.filter(b => +b.charAt(position) === (commonBit ^ 1));
        position++;
    }

    return parseInt(oxyPool[0], 2) * parseInt(c02Pool[0], 2);
}

module.exports = {part1, part2};