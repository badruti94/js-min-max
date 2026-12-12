function reverseString(word = '') {
    return word.split('').reverse().join('');
}

function palindrom(word = '') {
    return word === reverseString(word);
}

function anagram(word = '') {
    return Array.from(new Set(word.split(''))).join('');
}


module.exports = { reverseString, palindrom, anagram }