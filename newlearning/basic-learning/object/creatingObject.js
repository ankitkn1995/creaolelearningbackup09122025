// 1. creating object using literals
// object={property1:value1,property2:value2.....propertyN:valueN}
const literalObject = { id: 1, firstName: 'john', age: 40 };

console.log('object by using literals', literalObject);
// 2. creating object using new keyword
const newObject = new Object();
newObject.id = 1;

newObject.firstName = 'alice';
newObject.age = 42;

console.log("object by using new keyword",newObject);