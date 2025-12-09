function squarePattern(n) {
    // let star = ""
  for (let i = 0; i < n; i++) {
    let star = ""
    for (let j = 0; j < n; j++) {
        star +="* "
      // console.log('*',j);
    }
    // return star
    console.log(star)
  }
  
}

squarePattern(5)