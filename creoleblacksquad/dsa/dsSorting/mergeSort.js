// merge sort
const unsortedArray = [-6, 4, -2, 9, 1, 0];
function mergeSort(unSortedArray) {
  // recusion base condition
  if (unSortedArray.length < 2) {
    return unSortedArray;
  }

  const mid = Math.floor(unSortedArray.length / 2);
  const leftArray = unSortedArray.slice(0, mid);
  const rightArray = unSortedArray.slice(mid);
  return merge(mergeSort(leftArray), mergeSort(rightArray));
}

function merge(leftArray, rightArray) {
  const sortedArray = [];
  while (leftArray.length && rightArray.length) {
    if (leftArray[0] <= rightArray[0]) {
      sortedArray.push(leftArray.shift());
    } else {
      sortedArray.push(rightArray.shift());
    }
  }
  return [...sortedArray, ...leftArray, ...rightArray];
}
console.log(mergeSort(unsortedArray));
