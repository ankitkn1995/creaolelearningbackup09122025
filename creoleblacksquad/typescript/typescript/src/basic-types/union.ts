// union
function addFunc(a: any, b: any) {
    if (typeof a === 'number' && typeof b === 'number') {
        return a + b;
    }
    if (typeof a === 'string' && typeof b === 'string') {
        return a.concat(b);
    }
    throw new Error('Parameters must be numbers or strings');
}

let unionContent: number | string;
unionContent = 10;
unionContent = 'john';
// unionContent= false // compile error //Type 'boolean' is not assignable to type 'string | number'
function add(a: number | string, b: number | string): string | number {
  if (typeof a === 'number' && typeof b === 'number') {
    return a + b;
  }
  if (typeof a === 'string' && typeof b === 'string') {
    return a.concat(b);
  }
  throw new Error('Parameters must be numbers or strings');
}
