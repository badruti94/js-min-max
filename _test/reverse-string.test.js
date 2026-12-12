const { reverseString, palindrom, anagram } = require("../reverse-string")

describe('reverse-string.js', () => {
    it('should reverse string', () => {
        expect(reverseString('abc')).toEqual('cba');
        expect(reverseString('jagung')).toEqual('gnugaj');
        expect(reverseString('butiran')).toEqual('naritub');
    });

    it('should return true', () => {
        expect(palindrom('tutut')).toEqual(true);
        expect(palindrom('kapak')).toEqual(true);
        expect(palindrom('kupupuk')).toEqual(true);
    });
    it('should return unique', () => {
        expect(anagram('abcabc')).toEqual('abc');
        expect(anagram('badak')).toEqual('badk');
        expect(anagram('aaaiiuiiaaaaa')).toEqual('aiu');
    });
})