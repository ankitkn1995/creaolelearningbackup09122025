var car = new Vehicle('Honda', 'white', '2010', 'UK');
console.log(car);
// Vehicle { model: 'Honda', color: 'white', year: '2010', country: 'UK' }

let newCar1 = new Vehicle('Honda', 'white', '2010', 'UK');
console.log('newCar1 ', newCar1);
// newCar1  Vehicle { model: 'Honda', color: 'white', year: '2010', country: 'UK' }

function Vehicle(model, color, year, country) {
  this.model = model;
  this.color = color;
  this.year = year;
  this.country = country;
}
let newCar2 = new Vehicle('Honda', 'white', '2010', 'UK');

console.log('newCar2', newCar2);

// newCar2 Vehicle { model: 'Honda', color: 'white', year: '2010', country: 'UK' }