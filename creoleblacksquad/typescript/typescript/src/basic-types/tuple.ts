//  tuple
// tuple is a array with a fixed number of elements whose types are known.
let skills: [string, number];
skills = ['Programming', 5];
//  The order of values in a tuple is important.
// If we change the order of values of the skill tuple to [5, 'Programming'], we will get error
// skills =[5, 'Progamming'] // Type 'string' is not assignable to type 'number'

// It is a good practice to use tuples with data that are related to each other in a specific order.
//  optional tuple elements
let bgColor, headerColor: [number, number, number, number?];
bgColor = [0, 255, 255, 255, 0.5];
headerColor = [0, 255, 255];
