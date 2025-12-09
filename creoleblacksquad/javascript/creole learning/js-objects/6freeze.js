// Object.freeze()
/**
 * Object.freeze() method prevents new properties from being added to it and
 * prevents the modification of existing property,attribute and values.
 *
 */

// Object.freeze(obj)
// obj the object to freeze
// return value retuns the object that was passed to the function
const object1 = {
  property1: 2,
};

const object2 = Object.freeze(object1);
object2.property1 = 3;
console.log('freeze object and getting a freezed object is', object2);

const object3 = { prop: function () {}, name: 'john' };
console.log('object3', object3);
object3.name = 'ankit';
delete object3.prop;
console.log('object3 updated name and removed props propeties', object3);
const object4 = Object.freeze(object3);
object4.name = "john"
console.log("object3 freeze and return new object4 and trying update name",object4);
