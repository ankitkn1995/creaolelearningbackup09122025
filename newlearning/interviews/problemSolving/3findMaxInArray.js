const findMaxArray = (myArr) => {
  let arrayLength = myArr.length;
  let max = -Infinity;
  for (let i = 0; i < arrayLength; i++) {
    if (myArr[i] > max) {
      max = myArr[i];
    }
  }
  return max;
};
const arr = [5, 3, 9, 1, 7, 2, 8];
console.log(findMaxArray(arr));
//  find the largest element in a nested array

const nestedArr = [5, 7, 3, [10, 25], 39, [46, [50]]];
function flattenArray(nestedArr) {
  const flatArr = [];
  nestedArr.forEach((ele) => {
    if (Array.isArray(ele)) {
      flatArr.push(...flattenArray(ele));
    } else {
      flatArr.push(ele);
    }
  });
  return flatArr;
}
console.log(flattenArray(nestedArr));
function findMaxNestedStructure(nestedArr) {
  const flatArr = flattenArray(nestedArr);
  let max = -Infinity;
  for (let i = 0; i < flatArr.length; i++) {
    if (max < flatArr[i]) {
      max = flatArr[i];
    }
  }
  return max;
}

console.log(findMaxNestedStructure(nestedArr));
