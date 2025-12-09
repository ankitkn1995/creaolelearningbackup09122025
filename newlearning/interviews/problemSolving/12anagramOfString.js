function isAnagrams(str1, str2) {
  const str1length = str1.length;
  const str2length = str2.length;

  if (str1length !== str2length) {
    return false;
  }
  let count1 = {},
    count2 = {};
  for (let i = 0; i < str1.length; i++) {
    if (count1[str1[i]] === undefined) {
      count1[str1[i]] = 1;
    } else {
      count1[str1[i]]++;
    }
  }

  for (let i = 0; i < str2.length; i++) {
    if (count2[str2[i]] === undefined) {
      count2[str2[i]] = 1;
    } else {
      count2[str2[i]]++;
    }
  }

  for(let char in count1){
    if(count1[char]!==count2[char]){
        return false
    }
  }

  return true
}
console.log(isAnagrams("listen", "silent")); 
console.log(isAnagrams("john", "doe"))