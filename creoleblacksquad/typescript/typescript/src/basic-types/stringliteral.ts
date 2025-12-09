// string literal
//  the string literal allow us to define that accepts only one specified string literal.
let click:'click'
//  the click is string literal type that accepts a literal string 'click'

//  when we assign another string literal to the click, the typescript compiler will issue a error
// click = "dbclick" // compiler error // Type '"dbclick"' is not assignable to type 'click'

// click =1 // compiler error

// string literal combine with union types

let mouseEvent:'click'|'dbclick'|'mouseup'|'mousedown';

mouseEvent='click';
mouseEvent='dbclick';
mouseEvent='mousedown';
mouseEvent='mouseup';
// mouseEvent='mouseover' // compiler error
