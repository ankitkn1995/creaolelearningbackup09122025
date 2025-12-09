/**
 * 1.  Right angled triangle asscending
 * 1         ----------------- 0
 * 1 1       ----------------- 1
 * 1 1 1     ----------------- 2
 * 1 1 1 1   ----------------- 3
 * 1 1 1 1 1 ----------------- 4
 *
 * 2. Right angled triangle descending
 * 1 1 1 1 1 ----------------- 0
 * 1 1 1 1   ----------------- 1
 * 1 1 1     ----------------- 2
 * 1 1       ----------------- 3
 * 1         ----------------- 4
 *
 */
// 1. Right-angled triangle (ascending, hollow)
console.log("Right-angled triangle ascending (hollow)");
let raRow = 4;
for (let i = 0; i <= raRow; i++) {
  let row = '';
  for (let j = 0; j <= i; j++) {
    if (j === 0 || j === i || i === raRow) {
      row += '* ';
    } else {
      row += '  ';
    }
  }
  console.log(row);
}

// 2. Right-angled triangle (ascending, filled)
console.log("\nRight-angled triangle ascending (filled)");
let raRowf = 4;
for (let i = 0; i <= raRowf; i++) {
  let row = '';
  for (let j = 0; j <= i; j++) {
    row += '* ';
  }
  console.log(row);
}
// 3. Right-angled triangle (descending, hollow)
console.log("\nRight-angled triangle descending (hollow)");
let raRowd = 4;
for (let i = raRowd; i >= 0; i--) {
  let row = '';
  for (let j = 0; j <= i; j++) {
    if (j === 0 || j === i || i === raRowd) {
      row += '* ';
    } else {
      row += '  ';
    }
  }
  console.log(row);
}

// 4. Right-angled triangle (descending, filled)
console.log("\nRight-angled triangle descending (filled)");
let raRowdf = 4;
for (let i = raRowdf; i >= 0; i--) {
  let row = '';
  for (let j = 0; j <= i; j++) {
    row += '* ';
  }
  console.log(row);
}
