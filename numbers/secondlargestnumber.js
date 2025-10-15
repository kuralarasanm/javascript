let arr = [10, 5, 8, 20, 15];

arr.sort((a, b) => b - a); // Sort descending
let secondLargest = arr[1];

console.log(secondLargest); // 👉 15
// ------------------------------------------------
let arr1 = [10, 20, 20, 4, 45, 99, 99];
let unique = [...new Set(arr1)];
unique.sort((a, b) => b - a);

console.log(unique[1]); // 👉 45
// --------------------------------------------------
let arr = [10, 25, 30, 25, 40];

// Remove the max, then find next max
let max = Math.max(...arr);
arr = arr.filter(num => num !== max);

let secondLargest = Math.max(...arr);

console.log(secondLargest); // 👉 30

// -------------------------------------------------------
let arr = [10, 5, 8, 20, 15];
let first = -Infinity;
let second = -Infinity;
// Infinity → bigger than any number
// -Infinity → smaller than any number
console.log(-Infinity < -1000000000000); // true
console.log(Infinity > 9999999999999);   // true


for (let num of arr) {
  if (num > first) {
    second = first;
    first = num;
  } else if (num > second && num < first) {
    second = num;
  }
}

console.log(second); // 👉 15

// ----------------------------------
let arr = [5, 12, 7, 12, 9];

let first = -Infinity;
let second = -Infinity;

arr.reduce((_, num) => {
  if (num > first) {
    second = first;
    first = num;
  } else if (num > second && num < first) {
    second = num;
  }
}, 0);

console.log(second); // 👉 9


