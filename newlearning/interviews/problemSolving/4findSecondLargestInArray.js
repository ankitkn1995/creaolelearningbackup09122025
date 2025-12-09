function findSecondLargestInArray(myArr) {
  let arrayLength = myArr.length;
  let max = -Infinity;
  let secondMax = -Infinity;
  for (let i = 0; i < arrayLength; i++) {
    if (myArr[i] > max) {
      secondMax = max;
      max = myArr[i];
    } else if (myArr[i] > secondMax && myArr[i] !== max) {
      secondMax = myArr[i]
    }
  }
  return { max, secondMax };
}
const arr = [5, 3, 9, 1, 7, 2, 8];

console.log(findSecondLargestInArray(arr));
