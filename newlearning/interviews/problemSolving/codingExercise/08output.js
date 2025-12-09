var array1 = new Array(3);
console.log(array1);// [<3 empty items>]

var array2 = [];
array2[2] = 100;
console.log(array2);//[<2 empty items>,100]

var array3 = [, , ,];
console.log(array3);//[<3 empty items>]