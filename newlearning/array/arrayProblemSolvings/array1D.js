function generate1DArray(length) {
  const newArray = [];
  for (let i = 0; i < length; i++) {
    newArray.push(i + 1);
  }
  return newArray;
}

console.log(generate1DArray(5));
function generate1DRandomArray(length = 6, min = 1, max = 10) {
  const newArray = [];
  for (let i = 0; i < length; i++) {
    let randomNumber = Math.floor(Math.random()*(max - min + 1)) + min;
    newArray.push(randomNumber);
  }
  return newArray
}

console.log((generate1DRandomArray()));