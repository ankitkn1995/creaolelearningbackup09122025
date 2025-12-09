let numbers = [1, 2, 3, 4, NaN];
console.log(numbers.indexOf(NaN)); // 4 // correct -1
console.log(numbers.findIndex(Number.isNaN)) // 4