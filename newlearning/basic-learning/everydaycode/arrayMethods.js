// The Array.isArray() method is used to determine whether the passed value is an array.
// It returns true if the argument is an array, and false for any other data type.

const person = {
  name: 'john',
  email: 'john15@gmail.com',
};
const persons = [
  {
    name: 'john',
    email: 'john15@gmail.com',
  },
  {
    name: 'ankit',
    email: 'ankitknit15@gmail.com',
  },
];

console.log(
  'isArray, array passed as argument, returns:',
  Array.isArray(persons)
);
console.log(
  'isArray, empty array passed as argument, returns:',
  Array.isArray([])
);

console.log(
  'isArray, object passed as argument, returns:',
  Array.isArray(person)
);
console.log(
  'isArray, argumnets passed as argument, returns',
  Array.isArray(arguments)
);
console.log(
  'isArray, boolean passed as argument, returns:',
  Array.isArray(true)
);
console.log(
  'isArray, undefined passed as argument, returns:',
  Array.isArray(undefined)
);
console.log('isArray, null passed as argument, returns:', Array.isArray(null));
console.log(
  'isArray, string passed as argument, returns:',
  Array.isArray('john')
);
console.log(
  'isArray, empty string passed as argument, returns:',
  Array.isArray('')
);
console.log('isArray, NaN passed as argument, returns:', Array.isArray(NaN));
console.log(
  'isArray, function passed as argument, returns:',
  Array.isArray(isNaN)
);

// 1. Array.isArray() strictly checks for arrays only.
// 2. It does not rely on the object's type to determine if it behaves like an array; for example, array-like objects (like `arguments`) will return false.
// 3. This method is consistent and does not produce unexpected results for any edge cases.

// Array.from(arrayLike, mapFn, thisArg)

// Array.from() is used to create a new array instance from an array-like or iterable object
console.log(
  'Array.from() string passed as argument, returns:',
  Array.from('john')
);
console.log(
  'Array.from() string passed as argument, returns:',
  Array.from('456')
);
console.log(
  'Array.from() arguments passed as argument, returns:',
  Array.from(arguments)
);

// Array.from() return empty array
console.log(
  'Array.from() object passed as argument, returns:',
  Array.from(person)
);
console.log(
  'Array.from() number passed as argument, returns:',
  Array.from(123)
);
console.log(
  'Array.from() boolean passed as argument, returns:',
  Array.from(true)
);
console.log(
  'Array.from() empty string passed as argument, returns:',
  Array.from('')
);
console.log('Array.from() NaN passed as argument, returns:', Array.from(NaN));
console.log(
  'Array.from() function passed as argument, returns:',
  Array.from(isNaN())
);

// error "undefined" is not iterable
//  console.log("Array.from() undefined passed as argument, returns:", Array.from(undefined));

// error "object null is not iterable
// console.log("Array.from() null passed as argument, returns:", Array.from(null));

// Array.some(callbackFn, thisArg)
function isGreaterThan10(nums) {
  return nums > 10;
}
const numsArr1 = [2, 5, 8, 1, 4];
const numsArr2 = [12, 5, 8, 1, 4];

const numsArr3 = [12, 4, 6, true, false, undefined, null, NaN, isNaN()];
const newnumsArr1 = numsArr1.some(isGreaterThan10);
console.log('Array.some() method return false', newnumsArr1);

const newnumsArr2 = numsArr2.some(isGreaterThan10);
console.log('Array.some() method return true', newnumsArr2);

const newnumsArr1Bool = numsArr1.some((ele) => ele === true);
console.log('Array.some() newnumsArr1Bool  return false', newnumsArr1Bool);
const newnumsArr1Undefined = numsArr1.some((ele) => ele === undefined);
console.log(
  'Array.some() newnumsArr1Undefined  return false',
  newnumsArr1Undefined
);
const newnumsArr1Null = numsArr1.some((ele) => ele === null);
console.log('Array.some() newnumsArr1Null  return false', newnumsArr1Null);
const newnumsArr1BoolF = numsArr1.some((ele) => ele === false);
console.log('Array.some() newnumsArr1BoolF  return false', newnumsArr1BoolF);

const newnumsArr3Bool = numsArr3.some((ele) => ele === true);
console.log('Array.some() newnumsArr3Bool  return true', newnumsArr3Bool);
const newnumsArr3Undefined = numsArr3.some((ele) => ele === undefined);
console.log(
  'Array.some() newnumsArr3Undefined  return true',
  newnumsArr3Undefined
);
const newnumsArr3Null = numsArr3.some((ele) => ele === null);
console.log('Array.some() newnumsArr3Null  return null', newnumsArr3Null);
const newnumsArr3BoolF = numsArr3.some((ele) => ele === false);
console.log('Array.some() newnumsArr3BoolF  return true', newnumsArr3BoolF);
const newnumsArr3NaN = numsArr3.some((ele) => ele === NaN);
console.log('Array.some() newnumsArr3NaN  return true', newnumsArr3NaN);
const newnumsArr3isNaN = numsArr3.some((ele) => ele === isNaN());
console.log(
  'Array.some() newnumsArr3isNaN() method return true',
  newnumsArr3isNaN
);

// Array.find()
const newnumsArr1Find = numsArr1.find((ele) => ele > 5);
console.log('Array.find() return first matched elelment', newnumsArr1Find);
const newnumsArr1FindEvent = numsArr1.find((ele) => ele % 2 === 0);
console.log('Array.find() return first matched element', newnumsArr1FindEvent);
// find bject in array
const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' },
];
const user = users.find((user) => user.name === 'Bob');
console.log(user);

// edge cases
// 1. edge cases when we apply find method on empty array it will return undefined
const emptyArray = [];
const result = emptyArray.find((num) => num > 5);
console.log(result);

// 2. No matches find method return undefined if match dont found
const greaterThanTen = numsArr1.find((num) => num > 10);
console.log(greaterThanTen);

// 3.Mutability During Execution
const mutatednumsArr1 = numsArr1.find((nums, index, arr) => {
  if (index === 2) {
    arr[3] = 10;
  }
  return nums > 9;
});
console.log(mutatednumsArr1);

// 4. Callback with Non-Boolean Return
// If the callback does not explicitly return a boolean value, JavaScript coerces the result to a boolean
const callbackArr1 = numsArr1.find((nums) => nums);
// 5. thisArg Usage
// we can provide a context (thisArg) for the callback
const context = { threshold: 3 };
const thisArgArr1 = numsArr1.find(function (nums) {
  return nums > this.threshold;
}, context);

//   Array.findIndex() get the index of the first matching element
const numsArr1Firstindex = numsArr1.findIndex((nums) => nums > 2);
console.log(numsArr1Firstindex);
const numsArr1FirstindexBools = numsArr1.findIndex((nums) => nums > true);

console.log(numsArr1FirstindexBools);
const numsArr1IndexGreaterThan12 = numsArr1.findIndex((nums) => nums > 12);
console.log(numsArr1IndexGreaterThan12);
// Array.slice()
const slicingArr1 = [1, 2, 3, 4, 10, 9, 5, 3, 2];
console.log(slicingArr1.slice(0))
console.log(slicingArr1.slice(0,1))

console.log(slicingArr1.slice(2,2))
console.log(slicingArr1.slice(3,2))

console.log(slicingArr1.slice(-1))
console.log(slicingArr1.slice(-2))

console.log(slicingArr1.slice(-3,-1))
console.log(slicingArr1.slice(-1,2))
console.log(slicingArr1.slice(2,-1))

console.log(slicingArr1.slice(-1,-3))