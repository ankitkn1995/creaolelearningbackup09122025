// 1. re assignment
let x = 10
const y =20
x= 30;
// y=40;

// 2. hoisting
console.log(a); 
var a = 10;
// console.log(b); 
let b = 20;
// console.log(c); 
const c = 30;

// 3. block scope
{
    var a = 10;
    let b = 20;
    const c = 30;
    console.log(a); 
    console.log(b); 
    console.log(c);
}
console.log(a); 
// console.log(b); 
// console.log(c);

// 4. temporal dead zone
// console.log(d);
let d = 40;
// console.log(e);
const e = 50;

// mutable vs immutable binding
// mutable binding
let mutableBinding = 10;
mutableBinding = 20;
console.log(mutableBinding)

let arr1 = [1, 2, 3];
arr1.push(4);
console.log(arr1);
arr1 = [5, 6, 7];
console.log(arr1);

let obj1 = { name: "John" };
obj1 = { name: "jack" };
console.log(obj);
obj1.name = "John doe";
console.log(obj1);

// immutable binding
const immutableBinding = 30;
// immutableBinding = 40;
console.log(immutableBinding);

const arr2 = [1, 2, 3];
arr2.push(4);
console.log(arr2);
arr2 = [5, 6, 7];
console.log(arr2);

const obj2 = { name: "John" };
obj2 = { name: "jack" };  
obj2.name = "John doe";