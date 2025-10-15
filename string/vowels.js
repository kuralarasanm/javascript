let str = "kural";

let vowels = "aeiou"
let count = 0;

for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
        count++
    }
}
console.log(count);

// -------------------------------

{
    let str = "JavaScript is fun";
    let vowelCount = { a: 0, e: 0, i: 0, o: 0, u: 0 };

    for (let char of str.toLowerCase()) {
        if (vowelCount[char] !== undefined) {
            vowelCount[char]++;
        }
    }

    console.log(vowelCount);
}