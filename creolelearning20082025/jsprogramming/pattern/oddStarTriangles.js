function oddRightAnglePattern(n) {
  let i = 1;
  while (i <= n) {
    console.log("*")
    for(let j =1;j<=i;j++){
    console.log('*');
    }
    i++;
  }
}

oddRightAnglePattern(3)