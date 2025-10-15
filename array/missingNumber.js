{
  let arr = [1, 2, 4, 5, 6]; // missing 3
  let n = 6;

  let total = (n * (n + 1)) / 2;
  let sum = arr.reduce((a, b) => a + b, 0);

  let missing = total - sum;
  console.log(missing); // 👉 3
}

// --------------------------------------------

let arr = [1, 2, 4, 6, 7]; // missing 3 and 5
let n = 7;
let set = new Set(arr);
let missing = [];

for (let i = 1; i <= n; i++) {
  if (!set.has(i)) missing.push(i);
}

console.log(missing); // 👉 [3, 5]
// -------------------------------------------------
{
  let arr = [2, 3, 7, 1];
  arr.sort((a, b) => a - b); // [1,2,3,7]

  let missing = [];
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = arr[i] + 1; j < arr[i + 1]; j++) {
      missing.push(j);
    }
  }

  console.log(missing); // 👉 [4,5,6]
}

