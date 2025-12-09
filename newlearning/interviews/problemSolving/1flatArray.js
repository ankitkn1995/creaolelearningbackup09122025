function flattenArray(arr) {
  let result = [];
  function flatArray(newArr) {
    newArr.forEach((arrItem) => {
      if (Array.isArray(arrItem)) {
        return flatArray(arrItem);
      } else {
        result.push(arrItem);
      }
    });
  }
  flatArray(arr);
  return result;
}

console.log(flattenArray([1, 2, [3, [4, 5], 6], 7]));
