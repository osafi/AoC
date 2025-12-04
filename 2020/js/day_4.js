const { count } = require('../../utils/array');
const { extractNumbers } = require('../../utils/string');
const { inRange } = require('../../utils/number');
const { matchAllAsObject } = require('../../utils/regex');

const extractRegExp = /([a-z]{3}):(\S+)/g;

function part1(input) {
    return count(
        input.split('\n\n').map(record => matchAllAsObject(extractRegExp, record)),
        ({ecl, pid, eyr, hcl, byr, iyr, hgt}) => ecl && pid && eyr && hcl && byr && iyr && hgt
    );
}

function part2(input) {
    return count(
        input.split('\n\n').map(record => matchAllAsObject(extractRegExp, record)),
        ({ecl, pid, eyr, hcl, byr, iyr, hgt}) => {
            const byrValid = inRange(byr, 1920, 2002);
            const iyrValid = inRange(iyr, 2010, 2020);
            const eyrValid = inRange(eyr, 2020, 2030);

            const hgtValid = hgt && (
                (hgt.includes('cm') && inRange(extractNumbers(hgt), 150, 193)) ||
                (hgt.includes('in') && inRange(extractNumbers(hgt), 59, 76))
            );

            const eclValid = ['amb', 'blu', 'brn', 'gry', 'grn', 'hzl', 'oth'].includes(ecl);
            const hclValid = /^#[0-9a-f]{6}$/.test(hcl);
            const pidValid = /^[0-9]{9}$/.test(pid);

            return byrValid && iyrValid && eyrValid && hgtValid && eclValid && hclValid && pidValid;
        }
    );
}

module.exports = {part1, part2};