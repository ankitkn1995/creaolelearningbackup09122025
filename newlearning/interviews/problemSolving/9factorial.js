function factorialRecursive(n) {
  if ((n === 1) | (n === 0)) {
    return 1;
  }
  return n * factorialRecursive(n - 1);
}
console.log(factorialRecursive(3));

console.log(factorialRecursive(6));

function factorialIterative(n) {
    let fact =1;
    if(n===0||n===1){
        return fact;
    }
  for (let i = 1; i <= n; i++) {
    fact = fact * i
  }
  return fact
}
console.log(factorialIterative(3));
console.log(factorialIterative(6));
