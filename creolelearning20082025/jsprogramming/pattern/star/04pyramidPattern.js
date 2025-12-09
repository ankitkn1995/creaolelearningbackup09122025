function pyramidPattern(row) {
  for (let i = 1; i <= row; i++) {
    let star = '';
    let space = '';

    for (let j = 1; j <= row - i; j++) {
      // console.log('j ', j);
      space += ' ';
    }
    for (let k = 1; k <= 2 * i - 1; k++) {
      // console.log('k ', k);
      star += '*';
    }
    console.log(space + star);
  }
}

pyramidPattern(5);

// const newStr = 'newstr';
// const repeated = newStr.repeat(5);
// console.log(repeated);
