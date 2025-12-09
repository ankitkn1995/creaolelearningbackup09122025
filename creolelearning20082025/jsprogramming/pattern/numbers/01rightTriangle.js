function rightAngleTrianglesPattern(n) {
  for (let i = 0; i < n; i++) {
    let star = '';
    for (let j = 0; j < i + 1; j++) {
      star += `${j + 1} `;
    }
    console.log(star);
  }
}

rightAngleTrianglesPattern(5)
