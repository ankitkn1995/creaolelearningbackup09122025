// Find the min value from a array
// TC O(n) ; AS O(1)
function findMinInArray(arr) {
  if (arr.length === 0) return null;
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}
console.log(findMinInArray([1, 2, 3, 4, 5]));
console.log(findMinInArray([5, 5, 3, 4, 5]));
console.log(findMinInArray([-1, -2, -3, -4, -5]));
// Find the second min value from array
// TC O(n) ; AS O(1)
function findSecondMinInArray(arr) {
  if (arr.length < 2) return null;
  let min = Infinity;
  let secondMin = Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < min) {
      secondMin = min;
      min = arr[i];
    } else if (arr[i] < secondMin && arr[i] !== min) {
      secondMin = arr[i];
    }
  }
  return secondMin === Infinity ? null : secondMin;
}
console.log(findSecondMinInArray([1, 2, 3, 4, 5]));
console.log(findSecondMinInArray([5, 5, 3, 4, 5]));
console.log(findSecondMinInArray([-1, -2, -3, -4, -5]));
