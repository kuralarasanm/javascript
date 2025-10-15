let arr = [2, 4, 6, 8, 10, 12, 14];
console.log(arr.sort((a,b)=> a-b));

let target = 10;

function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

console.log(binarySearch(arr, target));

for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
        console.log(i);
    }
}
