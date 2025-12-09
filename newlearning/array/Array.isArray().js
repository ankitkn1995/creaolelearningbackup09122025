// Array.isArra() is find the provided object is array / dont. if array return true else return false
const object = { s: ['1,2,3'], r: 'chracter' };
console.log(
  `Array.isArray() find array { s: ['1,2,3'], r: 'chracter' }`,
  Array.isArray(object)
);

const newArray = [1, 2, 3, 4, 5];
console.log('Array.isArray() find array [1,2,3,4,5]', Array.isArray(newArray));
