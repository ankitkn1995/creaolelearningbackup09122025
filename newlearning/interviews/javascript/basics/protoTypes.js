function Person(name) {
  this.name = name;
}

Person.prototype.greet = function () {
  // this.name
  // this inside Person.prototype.greet refers to the instance of Person
  // this.name accesses the property name set in the constructor
  return `Hello, My name is ${this.name}`;
};

const person1 = new Person('John');
console.log(person1);

console.log(person1.greet());

const animal = {
  makeSound() {
    console.log('some sound');
  },
};
const dog = Object.create(animal);

console.log(dog);

dog.bark = function () {
  console.log('woof woof');
};
dog.makeSound();
dog.bark();

function Vechicle(type) {
  this.type = type;
}

Vechicle.prototype.getType= function(){
    return this.type
}
function Car(brand, type, model) {
    Vechicle.call(this,type);
    this.brand = brand;
    this.model = model;
}
// This sets up prototype inheritance, meaning Car instances inherit methods from Vehicle.prototype
// However, it also replaces the original Car.prototype object with a new one that has Vehicle.prototype as its prototype

Car.prototype = Object.create(Vechicle.prototype);
// As a result, Car.prototype.constructor now points to Vehicle instead of Car
Car.prototype.constructor = Car;
Car.prototype.getBrand = function(){
    return this.brand
}
const car1 = new Car('Toyota', 'Sedan', 'Corolla');
console.log(car1)
console.log(car1.getBrand())
console.log(car1.getType())

console.log(car1.constructor)