// chunk([1, 2, 3, 4, 5]); // [[1],[2],[3],[4],[5]]
// chunk([1, 2, 3, 4, 5, 6], 2); // [[1,2],[3,4],[5,6]]
// chunk([1, 2, 3, 4, 5], 3); // [[1,2,3],[4,5]]

function chunk(arr, size = 1) {
  let arrLength = arr.length;
  let chunkArray = [];
  for (let i = 0; i < arrLength; i += size) {
    console.log(i)
    const chunkElement = arr.slice(i, size + i);
    chunkArray.push(chunkElement);
  }
  return chunkArray;
}

console.log('inbuilt slice chunk array', chunk([1, 2, 3, 4, 5]));
console.log('inbuilt slice chunk array', chunk([1, 2, 3, 4, 5], 2));
console.log('inbuilt slice chunk array', chunk([1, 2, 3, 4, 5, 6], 3));
