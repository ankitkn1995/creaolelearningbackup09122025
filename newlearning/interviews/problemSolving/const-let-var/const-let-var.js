// 1. chained assignment of variables
let a,
  b = (c = 5);

console.log('a is local variable ', a);
console.log('b is local variable', b);
console.log('c is global variable ', c);

var x,
  y = (z = 6);
console.log('x is local variable', x);
console.log('y is local variable ', y);
console.log('z is global variable', z, window.z);
const d = 1,
  e = (f = 7);
console.log('d is local variable',d)
console.log('e is local variable',e)
console.log('f is local variable',f)
// 2. Variable Declaration without Initialization
let a1 = 6;
console.log("a1 is ",a1)
//const a2; // SyntaxError: Missing initializer in const declaration
// 3. Implicit Global Declaration
function init(){
    a3 = 20;
}
console.log("a3 is global variable and access outside function ",a3)
// Destructuring Assignment

let [x1, y1, z1] = [10, 20];
console.log(x1); 
console.log(y1); 
console.log(z1);

let [x2, y2, ...z2] = [10, 20,30,40,50];
console.log(x2); 
console.log(y2); 
console.log(z2);
let [x3, y3=10, z3] = [10, 20];
console.log(x); 
console.log(y); 
console.log(z);
// Object Property Destructuring

const obj = { name: "John", age: 25 };
const { name, city } = obj;

console.log(name); 
console.log(city);