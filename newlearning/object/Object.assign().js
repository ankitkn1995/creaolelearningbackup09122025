// Object.Assign() is used to copy one / more source object to target object.Object are assign and copy by reference.
// Object.assign(target,sources)

const object1 = {  
    a: 1,  
    b: 2,  
    c: 3  
  };  
  const object3= {  
    g: 1,  
    h: 2,  
    i: 3  
  }

const object2 = Object.assign({c:4,d:5},object1,object3);
console.log("object1 and object3 refrence copy in object2",object2);
