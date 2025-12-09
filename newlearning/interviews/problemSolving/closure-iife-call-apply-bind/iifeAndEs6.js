// counter iife
const counter = (function () {
  let count = 0;
  return {
    inc() {
      return ++count;
    },

    dec() {
      return count--;
    },
    get() {
      return count;
    },
  };
})();
console.log(counter.inc());

//   counter ES6
let count = 0;
export function inc() {
  return ++count;
}
export function dec() {
  return count--;
}

export function get() {
  return count;
}

// iffe in legacy jquery app / global scripts
(function () {
  const apiKey = 'api key';
  window.initializeKey = function () {
    return apiKey;
  };
})();
// iffe in plugin library
(function(global){

    console.log(global)
    function myLibrary(){
        console.log("my library initialized")
    }
    global.myLibrary = myLibrary
})(window)

