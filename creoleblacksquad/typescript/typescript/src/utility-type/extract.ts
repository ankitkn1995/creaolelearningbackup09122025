// Extacr<T,U>
type T1 = string | number | boolean;
type U1 = Extract<T1, string>;

const f_name: U1 = 'john';
// Type 'number' is not assignable to type 'string'
// const a:U = 10
