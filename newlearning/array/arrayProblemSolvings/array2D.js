function generate2DArray(rows, cols) {
  const newArray = [];
  for (let i = 0; i < rows; i++) {
    const row = [];
    for (let j = 0; j < cols; j++) {
      row.push(j + 1);
    }
    newArray.push(row)
  }
  return newArray
}
console.log(generate2DArray(2,3))