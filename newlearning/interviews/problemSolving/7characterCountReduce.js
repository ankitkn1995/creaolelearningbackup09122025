function characterCountInString(myString) {
    return myString.split("").reduce((acc, value) => {
      if (value !== ' ') {
        if (acc[value]) {
          acc[value] += 1;
        } else {
          acc[value] = 1;
        }
      }
      return acc;
    }, {});
  }
  
  console.log(characterCountInString('i am johen doe'));
  