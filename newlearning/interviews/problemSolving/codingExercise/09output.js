const obj = {
  prop1: function () {
    return 0;
  },
  prop2() {
    return 1;
  },
  ['prop' + 3]() {
    return 2;
  },
};
console.log(obj.prop1());// 0
console.log(obj.prop2()); // 1

console.log(obj.prop3());// 2
