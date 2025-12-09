// Array.prototype.every()
// It determines whether all the elements of array are satisfying the provided function conditions
// It returns true if all elements satisfy the condition else return false and it returns immediate
// as soon as it encounters element that doesnt statisfy
//  if the array is empty, every() returns true because there are dont have any element agains condition.

const isEven =(evenNumbers)=> evenNumbers.every((num) => num % 2 === 0);

console.log('[2,6,0,12] is even ', isEven([2, 6, 0, 12]));
console.log('[1,2,3,6] is even', isEven([1, 2, 3, 6]));

console.log('[] is even', isEven([]));
