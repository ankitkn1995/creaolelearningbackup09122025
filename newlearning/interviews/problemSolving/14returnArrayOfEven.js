const numArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function evenArrFilter(newArr) {
  return newArr.filter((ele) => ele % 2 === 0);
}
console.log(evenArrFilter(numArr));

function evenArrReduce(newArr) {
  return newArr.reduce((acc, curr) => {
    if (curr % 2 === 0) {
      acc.push(curr);
    }
    return acc;
  }, []);
}
console.log(evenArrReduce(numArr));
