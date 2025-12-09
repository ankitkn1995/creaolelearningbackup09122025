const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6, 9]);
// Before (Intersection)
const intersectionBefore = new Set([...setA].filter((ite) => setB.has(ite)));
console.log('Before ', intersectionBefore);
// After (Intersection)
const intersectionAfter = setA.intersection(setB);
console.log('After ', intersectionAfter);

// Before (union)
const unionBefore = new Set([...setA, ...setB]);
console.log('Union Before ', unionBefore);
// After (union)
const unionAfter = setA.union(setB);
console.log('Union After ', unionAfter);
// Before (difference)
const differenceBefore = new Set([...setA].filter((x) => !setB.has(x)));
console.log('Difference Before:', differenceBefore);

// After (difference)
const differenceAfter = setA.difference(setB);
console.log('Difference After:', differenceAfter);
