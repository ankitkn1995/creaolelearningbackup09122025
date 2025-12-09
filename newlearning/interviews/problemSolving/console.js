console.log('1.', 0.1 + 0.2 === 0.3); // false
console.log('2.', [1, 2] + [3, 4]); // 1,23,4
console.log('3.', [] == false); //false // correct answer true

console.log('4', 'foo' + +'bar'); // fooNaN
console.log('5.', !!''); //true // correct answer false
console.log('6.', true + false); // truefalse // correct answer 1

console.log('7.', 1 < 2 < 3); // true
console.log('8.', 3 > 2 > 1); // false
console.log('9.', [] + {}); // [object Object]
console.log('10.', {} + []); // [object Object]
console.log('11.', '5' - 1); // 4
console.log('12.', '5' + 1); // 51
console.log('13.', [] == []); // true // correct answer false
console.log('14.', 5 == '5'); // true
console.log('15.', 5 === '5'); // false
console.log('16.', typeof NaN); // number
console.log('17.', typeof null); // object
console.log('18.', [] instanceof Array); // true
console.log('19.', null == undefined); // true
console.log('20.', null === undefined); // false
console.log('21.', !!null); // false
console.log('22.', typeof function () {}); // function object // correct answer function
console.log('23.', '10'- -'5'); // 5 // correct answer 15
console.log('24.', 1 + '2' + 3); // 123
console.log('25.',(1 || 0) && (0 || 1)); // true // correct answer 1
