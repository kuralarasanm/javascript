function removeDuplicates(arr) {
    return [...new Set(arr)];
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); // [1, 2, 3, 4, 5]

let arr = [1, 2, 3, 4, 5, 4, 2, 1];

let arr1 = [...new Set(arr)];

console.log(arr1);
// ----------------------------------------

let arr = [1, 2, 2, 3, 4, 4, 5];

let unique = arr.filter((item, index) => arr.indexOf(item) === index);

console.log(unique); // 👉 [1, 2, 3, 4, 5]
// --------------------------------------------
{
let arr = [1, 2, 2, 3, 4, 4, 5];

let unique = arr.reduce((acc, curr) => {
  if (!acc.includes(curr)) {
    acc.push(curr);
  }
  return acc;
}, []);

console.log(unique); // 👉 [1, 2, 3, 4, 5]
}
// -----------------------------------------------
{
let arr = [1, 2, 2, 3, 4, 4, 5];
let unique = [];

for (let i = 0; i < arr.length; i++) {
  if (!unique.includes(arr[i])) {
    unique.push(arr[i]);
  }
}

console.log(unique); // 👉 [1, 2, 3, 4, 5]
}
// -----------------------------------------------------
{
let arr = [1, 2, 2, 3, 4, 4, 5];
let obj = {};
let unique = [];

for (let i = 0; i < arr.length; i++) {
  if (!obj[arr[i]]) {
    obj[arr[i]] = true;
    unique.push(arr[i]);
  }
}

console.log(unique); // 👉 [1, 2, 3, 4, 5]
}
