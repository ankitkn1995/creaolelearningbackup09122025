function hcfgcd(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}
console.log(hcfgcd(24, 36));
function lcm(a, b) {
  return (a * b) / hcfgcd(a, b);
}
console.log(lcm(24, 36));

function lcmBrute(a, b) {
  let max = a > b ? a : b;
  let lcm = max;
  while (lcm % a !== 0 || lcm % b !== 0) {
    lcm += max;
  }
  return lcm;
}
console.log(lcmBrute(12, 18));
console.log(lcmBrute(5, 7));
console.log(lcmBrute(6, 8));  