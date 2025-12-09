//  generics
function identity<T>(arg: T): T {
  return arg;
}
const num = identity<number>(10);
const str = identity<string>('john')

let numbers = [1, 5, 7, 4, 2, 9];
let colors = ['red', 'green', 'blue'];

function getRandomNumberElement(items: number[]): number {
  let randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex];
}

console.log(getRandomNumberElement(numbers));
function getRandomStringElement(items: string[]): string {
  let randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex];
}
console.log(getRandomStringElement(colors));

function getRandomAnyElement(items: any[]): any {
  let randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex];
}
console.log(getRandomAnyElement(numbers));
console.log(getRandomAnyElement(colors));
function getRandomElement<T>(items: T[]): T {
  let randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex];
}
console.log(getRandomElement<number>(numbers));
console.log(getRandomElement<string>(colors));
