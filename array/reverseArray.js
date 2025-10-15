function reverseArray(arr) {
    return arr.reverse();
}

console.log(reverseArray([1, 2, 3, 4])); // [4, 3, 2, 1]

let arr = [1, 2, 3, 4, 5];
let reversed = [];

for (let i = arr.length - 1; i >= 0; i--) {
    console.log(arr[i]);
    reversed.push(arr[i])
}
console.log(reversed);
// ------------------------------------
let arr = [1, 2, 3, 4, 5];
let reversed = [];

for (let num of arr) {
  reversed.unshift(num); // insert at the beginning
}

console.log(reversed); // 👉 [5, 4, 3, 2, 1]

// ------------------------------------------------

let arr = [1, 2, 3, 4, 5];
let reversed = arr.reduce((acc, val) => [val, ...acc], []);

console.log(reversed); // 👉 [5, 4, 3, 2, 1]

