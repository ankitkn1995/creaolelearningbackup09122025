// Array.from() it will create a new array that holds the shallow copy from array / iterable object.
const originalArray = [1, 2, { a: 3, b: 4 }, 5]
const shallowCopy = Array.from(originalArray);

shallowCopy[2].a = 99;
console.log("original array",originalArray);
console.log("shallow copy array",shallowCopy);

const arrayFrom =  Array.from("You are viewing an example of string");
console.log("Arra.from() method is for converting / creating a new array",arrayFrom);

const arrayAndCharater = [1,2,"character",3,4,5];
const arrayFromAndCharacter = Array.from(arrayAndCharater)
console.log("array and chacter Array.from() copy array",arrayFromAndCharacter)