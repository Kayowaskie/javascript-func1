// Find Maximum
function findMax(arr) {
    return Math.max(...arr);
}

// Find Minimum
function findMin(arr) {
    return Math.min(...arr);
}

// Sum of Array
function sumArray(arr) {
    return arr.reduce((acc, num) => acc + num, 0);
}

// Filter Array (example: filter numbers greater than 5)
function filterArray(arr, condition) {
    return arr.filter(condition);
}

// Test examples
const numbers = [3, 7, 2, 9, 5];
console.log(findMax(numbers)); // 9
console.log(findMin(numbers)); // 2
console.log(sumArray(numbers)); // 26
console.log(filterArray(numbers, num => num > 5)); // [7, 9]
