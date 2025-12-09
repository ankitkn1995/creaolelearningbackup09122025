// radix sort
//  helper functions
// 1. count digit
// 2. get digit
// 3. most digits
function countDigit(nums) {
  if (nums === 0) return 1;
  return Math.floor(Math.log10(Math.abs(nums))) + 1;
}
console.log('count of digit 123 are', countDigit(123));
console.log('count of digit 1234 are', countDigit(1234));
function getDigit(nums, i) {
  return Math.floor(nums / Math.pow(10, i)) % 10;
}

console.log('get digit from 123 at position 2', getDigit(123, 2));
console.log('get digit from 1234 at position 2', getDigit(1234, 2));
function getMostDigits(numsArray) {
  let max = -Infinity;
  for (let el of numsArray) {
    max = Math.max(max, countDigit(el));
  }
  return max;
}

console.log(
  'get most digits from  [1,22,333,4444,55555]',
  getMostDigits([1, 22, 333, 4444, 55555])
);
console.log(
  'get most digits from [1,12,24,400]',
  getMostDigits([1, 12, 24, 400])
);

function radixSort(numsArray) {
  const digitCount = getMostDigits(numsArray);
  for (let i = 0; i < digitCount; i++) {
    const digitArray = Array.from({ length: 10 }, () => []);
    for (let j = 0; j < numsArray.length; j++) {
      let digit = getDigit(numsArray[j], i);
      digitArray[digit].push(numsArray[j]);
    }

    numsArray = [].concat(...digitArray);
  }
  console.log(digitCount);
  return numsArray;
}
console.log(
  'get sorted array [55555,1,22,4444,333] by radix sorts',
  radixSort([55555, 1, 22, 4444, 333])
);

console.log('get sorted array [1,10,6,0,2,1]', radixSort([1, 10, 6, 0, 2, 1]));
