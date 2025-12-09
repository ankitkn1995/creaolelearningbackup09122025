(function(){
    console.log("iife")
})();
(function(name){
    console.log(`My name is ${name}`)
})("John");