function invertedRightAngleTrianglesPattern(n) {
  for (let i = 0; i < n; i++) {
    let star = '';
    for (let j = 0; j < n-i; j++) {
      star += `${j + 1} `;
    }
    console.log(star);
  }
}

invertedRightAngleTrianglesPattern(5)