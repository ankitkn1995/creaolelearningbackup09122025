function hollowSquarePattern(n) {
  // let star = ""
  for (let i = 0; i < n; i++) {
    let star = '';
    for (let j = 0; j < n; j++) {
      if (j > i + 1 && j < n) {
      } else {
        star += '* ';
      }
      // console.log('*',j);
    }
    // return star
    console.log(star);
  }
}

hollowSquarePattern(5);
