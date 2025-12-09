// any type
//  when we may need to store a value in a variable, but we dont know its type when writing a program.
// and the unknown value may come from a third party API / user input.

//  in this scenario we opt out of the type checking and allow the value to pass through the compile tim
let content: any;
content = 1;

console.log(content);

content = 'john';
console.log(content);
content = [1, 2, 3];
const total = content.reduce((a: number, b: number) => a + b, 0);
console.log(total)
//  json may come from a third party api
const json = `{"latitude": 10.11, "longitude":12.12}`;

// parse JSON to find location
const currentLocation = JSON.parse(json);
console.log(currentLocation)

// when we access the non existing property of the current location variable, typescript doesnt carry any checks.
// The typescript compile doesnt complain any errors.

console.log(currentLocation.x);
console.log(currentLocation.func());