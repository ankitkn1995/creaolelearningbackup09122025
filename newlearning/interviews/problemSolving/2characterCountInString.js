function characterCountInString(myString) {
  let characterCount = {};
  let stringLength = myString.length;
  for (let i = 0; i < stringLength; i++) {
    if (myString[i] !== ' ') {
      if (!characterCount[myString[i]]) {
        characterCount[myString[i]] = 1;
      } else {
        characterCount[myString[i]] += 1;
      }
    }
  }
  return characterCount;
}

console.log(characterCountInString('i am john doe'));
