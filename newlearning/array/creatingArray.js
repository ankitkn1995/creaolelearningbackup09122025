// 1. using new keyword
const newArray = new Array();
console.log("New array create using 'new' keyword",newArray);

// 2. using array literals
const initializeArray = [];
console.log("Initialize array",initializeArray);

// 3. using array contructor
const construcArray = new Array(5).fill(null).map((_,index)=> index+1);
console.log("contruct array contructor",construcArray);
// array fill with empty
const emptyArray = new Array(5)

console.log("empty array",emptyArray)