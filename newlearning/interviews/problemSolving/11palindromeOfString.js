function isPalindromeOfStringRecursive(str, left, right) {
  if (left >= right) {
    return true;
  }
  if (str[left] !== str[right]) {
    return false;
  }

  return isPalindromeOfStringRecursive(str, left + 1, right - 1);
}
function checkPalindromeRecursive(str) {
  return isPalindromeOfStringRecursive(str, 0, str.length - 1);
}

console.log(checkPalindromeRecursive('madam'));
console.log(checkPalindromeRecursive('hello'));

function isPalindromeOfStringIterative(str) {
  let left = 0;
  let right = str.length - 1;
  while(left<right){
    if(str[left]!==str[right]){
        return false
    }
    left++;
    right--
  }
  return true
}
console.log(isPalindromeOfStringIterative("abbcbba"));
console.log(isPalindromeOfStringIterative("abcabc"));
