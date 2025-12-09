// Object.keys()
/**
 * This method returns array of a given object own property names.
 */

//  Object.values()
/**
 * This method returns array of values.\, in same order as they provided by a forn-in loop
 *
 */
// Object.values(obj)
// obj it is the object whose enumerable own property values are to be returned.

// return value this method returns array of a given objects own enumerable property value.

const object1 = {
  a: 'ankit',
  b: 0,
  c: false,
};
const objValues1 = Object.keys(object1);
console.log('object1 keys', objValues1);
const object2 = {
  a: 'ankit',
  b: 36,
  c: true,
};
const objValues2 = Object.keys(object2);
console.log('object2 keys', objValues2);

const object3 = {};
const objValue3 = Object.keys(object3);
console.log('empty object3 values', objValue3);

// if an object has duplicate keys, the last one will override the earlier ones
const object4 = {
  a: undefined,
  b: null,
  c: typeof true,
  e: NaN,
  f: typeof null,
  a: 20,
};
const objValue4 = Object.keys(object4);
console.log('object4 values', objValue4);

//  Object.values()
/**
 * This method returns array of values.\, in same order as they provided by a forn-in loop
 *
 */
// Object.values(obj)
// obj it is the object whose enumerable own property values are to be returned.

// return value this method returns array of a given objects own enumerable property value.

const object5 = {
  a: 'ankit',
  b: 0,
  c: false,
};
const objValues5 = Object.values(object5);
console.log('object1 values', objValues5);
const object6 = {
  a: 'string',
  b: 36,
  c: true,
};
const objValues6 = Object.values(object6);
console.log('object2 values', objValues6);

const object7 = {};
const objValue7 = Object.values(object7);
console.log('empty object3 values', objValue7);

const object9 = {
  a: undefined,
  b: null,
  c: typeof true,
  e: NaN,
  f: typeof null,
};
const objValue9 = Object.values(object9);
console.log('object4 values', objValue9);
//  non enmerable properties
/**
 * Object.keys() and Object.values() only return the enumerable properties of object5.
 * Properties defined as non enumerable will dont be included
 */

const obj10 = {};
Object.defineProperty(obj10, 'hidden', { value: 'secret', enumerable: false });
console.log(
  'object ',
  obj10,
  'of ',
  'non enumerable properteis',
  Object.keys(obj10),' value of non enumerable propety is ',obj10.hidden
);
console.log('keys using Object.getOwnPropertyNames():', Object.getOwnPropertyNames(obj10));

// inherited properties
/**
 * Both Object.keys() and Object.values() will only list properties
 * directly defined on the object, not properties inherited from its prototype.
 */
const parent = { a: 1 };
const child = Object.create(parent);
child.b = 2;
console.log(
  'parent object is ',
  parent,
  'a and child object is ',
  child,
  "and inherited property value 'a' is ",
  child.a,
  ' get keys using Object.keys() method are ',
  Object.keys(child)
);
// for-in loop is access and show both own and inerited properties
for (let key in child) {
  console.log('key from chinld using for-in', key);
}
// symbols
/**
 * Object.keys() and Object.values() will ignore symbol keyed properties.
 * if a property in the object is created with a symbol as the key, it wont be reflected in the XPathResult.
 *
 */

const sys = Symbol('sym');
const obj12 = { a: 1, [sys]: 2 };

console.log(
  'define symbol type variable [sym] use as a key then properties are ',
  Object.keys(obj12)
);

// Order of keys
/**
 * The order of keys returned by Object.keys() / values returned by Object.value() is
 * dont guaranteed to match the insertion order exactly for all types of keys,although most
 * modern engines return them in insertion order for non integer keys. Numeric keys are returned in ascending order.
 *
 */

const obj13 = { 100: 'a', 2: 'c', 20: 'b' };
console.log(
  'object ',
  obj13,
  'has order of properties when getting keys using Object.keys()',
  Object.keys(obj13)
);
console.log(
  'object ',
  obj13,
  'has order of properties values when getting values using Object.values()',
  Object.values(obj13)
);

const obj14 = { a: 100, c: 2, b: 20 };
console.log(
  'object ',
  obj14,
  'has order of properties when getting keys using Object.keys()',
  Object.keys(obj14)
);
console.log(
  'object ',
  obj14,
  'has order of properties values when getting values using Object.values()',
  Object.values(obj14)
);
