"use strict";
// Reacord<keys,Types> 
// constructs a type with a set of properties K of type T. It is useful for creating types where keys are dynamic.
const data = [
    {
        name: 'john',
        age: 20,
    },
    {
        name: 'jack',
        age: 25,
    },
];
const userDetails = data.reduce((acc, curr, index) => {
    acc[String(index)] = Object.assign({}, curr);
    return acc;
}, {});
console.log(userDetails);
