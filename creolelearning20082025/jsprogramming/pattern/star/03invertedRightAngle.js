function invertedRightAnglePattern(n) {
  // let star = ""
  for (let i = 0; i < n; i++) {
    let star = '';
    for (let j = 0; j < n - i; j++) {
      star += '* ';
      // console.log('*',j);
    }
    // return star
    console.log(star);
  }
}

invertedRightAnglePattern(5);
