// "use strict"
function foo() {
  let x = (y = 0);
  x++;
  y++;
  return x;
}
console.log(foo(), typeof x, typeof y);// 1, number, number // correct answer 1, undefined, number
// typeof x:
// we are defining variable using let so x is a local variable and is not accessible outside the function scope. Therefore, typeof x is undefined

// 1. Variation with var and let for y inside the function
function foo1() {
  // let x = (var y = 0);  //  syntax error
  // let x = (let y = 0);  // syntax error
  // x++;
  // y++;
  // return x;
}
console.log('syntax error comment logic', foo1(), typeof x1, typeof y1);// undefined, undefined, undefined
// when we define chained variable with chained keywords it will throw a syntax error

// 2. Declare x and y with proper scoping
function foo2() {
  let x2 = 0;
  let y2 = 0;
  x2++;
  y2++;
  return x2;
}
console.log(foo2(), typeof x2, typeof y2); // 1, undefined, undefined
// as we are defining x2, and y2 variable inside function so they are function scoped so we cant access outside the function

// 3. What if we use var instead of let

function foo3() {
  var x3 = (y3 = 0);
  x3++;
  y3++;
  return x3;
}
console.log(
  'declare variable var instead of let ',
  foo3(),
  typeof x3,
  typeof y3
); // 1, undefined, number
// If we declare a variable inside function using let,var,const their scope is function scoped so we cant access them outside of function

// 4. Strict Mode Example
function foo4() {
  let x4 = (y4 = 0); // In strict mode, this will throw an error for `y`, referenceError y is not defined
  x4++;
  y4++;
  return x4;
}
console.log(foo4(), typeof x4, typeof y4); // referenceError y4 is not defined
// when we are using strict mode it throw error referenceError y4 is not defined

// 5. Multiple Declarations with var and Global Scope
var x5 = 5,
  y5 = 10;
function foo5() {
  var x5 = (y5 = 20);
  return x5;
}
console.log(foo5(), x5, y5); // 20, 5, 20

// 6. redeclaring Variables Globally
var a = 1;
var a = 2;
console.log(a); // 2
// when we declare a variable using var keyword we can redeclare using same name
let b = 1;
// let b = 2 // syntax error idetifier b has already been declared
// when we declare a variable using let keyword we cant redeclare using same name

// 7. understanding const in Complex Declarations
function foo6() {
    const x6 = (y6 = 5);
    y6++;
    console.log(x6, y6);
  }
  foo6(); // 5, 6
  console.log(typeof x6, y6); // undefined, 6
// as we are defining a variable using const keyword,we cant access outside of function scope