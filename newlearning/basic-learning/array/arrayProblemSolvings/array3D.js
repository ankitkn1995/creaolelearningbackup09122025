// create 3D array
[
  [
    [1, 2, 3],
    [4, 5, 6],
  ],
  [
    [7, 8, 9],
    [11, 12, 13],
  ],
];
// javascript method to ccreate a 3D array
function generate3DArray(x, y, z) {

  const new3DArray = [];
  for (let i = 0; i < x; i++) {
    const array2D = [];
    for (let j = 0; j < y; j++) {
      const row = [];
      for (let m = 0; m < z; m++) {
        row.push(m + 1);
      }
      array2D.push(row);
    }
    new3DArray.push(array2D);
  }
  return new3DArray;
}

console.log(generate3DArray(2, 3, 3));
