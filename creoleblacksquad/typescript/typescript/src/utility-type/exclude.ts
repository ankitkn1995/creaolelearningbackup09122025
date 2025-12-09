// Exclude<T,U>
type T2 = string | number | boolean | null | undefined;
type U2 = Exclude<T2, null | undefined>;
const value1: U2 = 20;
const value2: U2 = 'john';
