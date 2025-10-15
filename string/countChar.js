const str = "kuralarasan";
let count = {};

for (let char of str) {
    if (char !== " ") {
        count[char] = (count[char] || 0) + 1;
    }
}
console.log(count);
