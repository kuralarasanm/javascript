function isAnagram(a, b) {
    return a.split('').sort().join('') === b.split('').sort().join('');
}

console.log(isAnagram("listen", "silent"));
// -----------------------------------------------------------------

function isAnagram(str1, str2) {
    if (str1.length !== str2.length) return false;

    let count = {};

    for (let char of str1) {
        count[char] = (count[char] || 0) + 1;
    }

    for (let char of str2) {
        if (!count[char]) return false;
        count[char]--;
    }

    return true;
}

console.log(isAnagram("heart", "earth")); // 👉 true
console.log(isAnagram("rat", "car"));     // 👉 false


