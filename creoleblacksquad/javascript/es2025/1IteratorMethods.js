// before
const result = [1, 2, 3].map((ite) => ite * 2);
console.log(result);
// after
const iter = [1, 2, 3].values().map((ite) => ite * 2)
const iterResult = iter.toArray();
console.log(iterResult);
