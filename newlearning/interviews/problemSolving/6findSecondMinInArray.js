function findSecondMinInArray(myArr) {
  let arrayLength = myArr.length;
  let min = Infinity;
  let secondMin = Infinity;
  for (let i = 0; i < arrayLength; i++) {
    let current = myArr[i];
    if (min > current) {
      secondMin = min;
      min = current;
    } else if (secondMin > current && current !== min) {
      secondMin = current;
    }
  }

  return { min, secondMin };
}
const arr = [5, 3, 9, 1, 7, 2, 8]
console.log(findSecondMinInArray(arr))