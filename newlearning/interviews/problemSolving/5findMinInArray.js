const findMinInArray = (myArr) => {
  let arrayLength = myArr.length;
  let min = Infinity;
  for (let i = 0; i < arrayLength; i++) {
    let current = myArr[i];
    if (min > current) {
      min = current;
    }
  }
  return min;
};
const arr = [5, 3, 9, 1, 7, 2, 8];
console.log(findMinInArray(arr));
