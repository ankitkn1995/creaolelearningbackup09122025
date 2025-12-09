function rightAnglePattern(n) {
    // let star = ""
  for (let i = 0; i < n; i++) {
    let star = ""
    for (let j = 0; j < i+1; j++) {
        star +="* "
    }
    console.log(star)
  }
  
}
rightAnglePattern(5)