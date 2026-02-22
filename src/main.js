import { myMap, myFilter, myReduce, myFind } from "./utils.js";

const numbers = [1, 2, 3, 4, 5];

console.log("Original Array:", numbers);

// MAP
const doubled = myMap(numbers, (num) => num * 2);
console.log("myMap Result:", doubled);

// FILTER
const greaterThanTwo = myFilter(numbers, (num) => num > 2);
console.log("myFilter Result:", greaterThanTwo);

// REDUCE
const sum = myReduce(numbers, (acc, num) => acc + num, 0);
console.log("myReduce Result:", sum);

// FIND
const found = myFind(numbers, (num) => num > 3);
console.log("myFind Result:", found);