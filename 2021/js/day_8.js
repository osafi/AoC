const { sorted, sum } = require('../../utils/array');
const { numberOfLettersInCommon, lines } = require('../../utils/string');

const knownSegmentsRegex = /\b(\w{2})\b|\b(\w{3})\b|\b(\w{4})\b|\b(\w{7})\b/g;

function part1(input) {
    return lines(input)
        .map(l => l.split("|")[1])
        .join(" ")
        .match(knownSegmentsRegex)
        .length;
}

function part2(input) {
    const inputLines = lines(input);

    return sum(inputLines.map(l => {
        const [patternText, outputText] = l.split("|");

        const [one, seven, four, eight] = sorted(
            patternText.match(knownSegmentsRegex),
            (a, b) => a.length - b.length
        );

        const zeroSixOrNinePatterns = patternText.split(" ").filter(s => s.length === 6);
        const nine = zeroSixOrNinePatterns.find(p => numberOfLettersInCommon(p, four) === 4);
        const zero = zeroSixOrNinePatterns.filter(p => p !== nine).find(p => numberOfLettersInCommon(p, seven) === 3);
        const six = zeroSixOrNinePatterns.filter(p => p !== nine && p !== zero)[0];

        const twoThreeOrFivePatterns = patternText.split(" ").filter(s => s.length === 5);
        const five = twoThreeOrFivePatterns.find(p => numberOfLettersInCommon(p, six) === 5);
        const three = twoThreeOrFivePatterns.filter(p => p !== five).find(p => numberOfLettersInCommon(p, four) === 3);
        const two = twoThreeOrFivePatterns.filter(p => p !== five && p !== three)[0];

        const patterns = [zero, one, two, three, four, five, six, seven, eight, nine];

        const decodedAsString =
            outputText.trim()
                .split(" ")
                .map(o => patterns.findIndex(p => o.length === p.length && numberOfLettersInCommon(o, p) === o.length))
                .join("");
        return parseInt(decodedAsString);
    }));
}

module.exports = {part1, part2};