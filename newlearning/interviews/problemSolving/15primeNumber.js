function primeNumber(num) {
  if (num <= 1) {
    return `${num} is not a prime number`;
  }

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return `${num} is not a prime number`;
    }
  }

  return `${num} is a prime number`;
}

console.log(primeNumber(3));
//  Optimized Approach (Without Built-ins)
function isPrime(num) {
  if (num <= 1) {
    return `${num} is not a prime number`;
  }

  // Check only up to √num for efficiency
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) {
      return `${num} is not a prime number`;
    }
  }

  return `${num} is a prime number`;
}

const nums = 19

console.log(`${nums} is ${isPrime(nums) ? 'a prime' : 'not a prime'} number`);

// Optional Version With Built-in
function isPrimeSqrt(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    console.log(i)
    if (num % i === 0) return false;
  }
  return true;
}
const num = 7;

console.log(`${num} is ${isPrimeSqrt(num) ? 'a prime' : 'not a prime'} number`);
