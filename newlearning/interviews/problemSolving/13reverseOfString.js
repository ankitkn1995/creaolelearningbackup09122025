const str = 'I am john';
function reverseString(str) {
  let revString = '';
  for (let i = 0; i < str.length; i++) {
    revString = str[i] + revString;
  }
  return revString;
}

console.log(reverseString(str));

/**
 * Time Complexity (TC): O(n^2)
 * Due to string immutability in JavaScript, revString = str[i] + revString creates a
 * new string each time — leading to quadratic time.
 *
 * Auxiliary Space (AS): O(n)
 *
 *  */
// Optimal Approach (Convert to Array and Swap in Place)

function reverseStringOptimize(str) {
  // Step 1: Convert string to array manually
  const strArr = [];
  for (let i = 0; i < str.length; i++) {
    strArr[i] = str[i];
  }
  // Step 2: Use two-pointer approach to reverse in place
  let left = 0,
    right = strArr.length - 1;

  while (left < right) {
    let temp = strArr[left];
    strArr[left] = strArr[right];
    strArr[right] = temp;
    left++;
    right--;
  }
  // Step 3: Manually rebuild string from array
  let revString = '';

  for (let j = 0; j < strArr.length; j++) {
    revString += strArr[j];
  }
  return revString
}

console.log(reverseStringOptimize(str));