/*********************************************** call, apply and bind *********************************************************** */
const person = {
  name: 'john',
  greeting: function (greeting) {
    console.log(greeting + ' ' + this.name);
  },
};
const newPerson = { name: 'john doe' };

person.greeting('good morning');
// call
person.greeting.call(newPerson, 'goo morning');

// apply
person.greeting.apply(newPerson, ['good morning']);
// bind
let bindgreet = person.greeting.bind(newPerson, 'good morning');
bindgreet();

/******************************************** immediate invoke function expression **************************************************************** */
(function () {
  console.log('i am iife');
})();

const sum = ((x, y) => {
  x = 5;
  y = 7;
  return x + y;
})(10, 10);
x = 6;
console.log(sum);
// 1. data privacy
const counterIIfe = (() => {
  let count = 0;
  return {
    increment: function () {
      return count + 1;
    },
    decrement: function () {
      return count - 1;
    },
    getCount: () => {
      return count;
    },
  };
})();

// 2. Initialization logic that runs once
(function init() {
  console.log('intialize running once');
})();

// 3. Avoiding global variables in legacy scripts
// in older browsers or when multiple scripts are on the same page
(function () {
  const temp = 'temporary value';
  console.log(temp);
})();

console.log(typeof temp);

/********************************************** closures ************************************************************************* */
function makeCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = makeCounter();
console.log(counter());
console.log(counter());
// 1. Data encapsulation /private variables

function createAccount(initialBalance) {
  let balance = initialBalance;
  return {
    deposit(amount) {
      balance += amount;
    },
    withdraw(amount) {
      if (amount <= balance) {
        balance -= amount;
      }
    },
    getBalance() {
      return balance;
    },
  };
}
// 2. Event handlers with preserved state
function setupClickCounter(buttonId) {
  let count = 0;
  document.getElementById(buttonId).addEventListener('click', function () {
    count++;
    console.log(`Clicked ${count} times`);
  });
}

// setupClickCounter("closure-action");
//  3. Custom iterators / generators
function createIdGenerator() {
  let id = 0;
  return function () {
    return ++id;
  };
}
const getNextId = createIdGenerator();

console.log(getNextId());
console.log(getNextId());

// 4. Factory functions (React hooks, API clients)
function createLogger(prefix) {
  return function (message) {
    console.log(`[${prefix}] ${message}`);
  };
}

const errorLogger = createLogger('ERROR');
const infoLogger = createLogger('INFO');

errorLogger('Something went wrong');
infoLogger('App started');

// memoization (caching expensive ops)
function memoize(fn) {
  const cache = {};

  return function (arg) {
    if (cache[arg]) return cache[arg];
    const result = fn(arg);
    cache[arg] = result;
    return result;
  };
}

const square = memoize((n) => n * n);

console.log(square(4));

console.log(square(5));

for (var i = 0; i < 5; i++) {
  setTimeout(() => {
    console.log(`iteration ${i + 1} has i `, i);
  }, 100);
}

for (var j = 0; j < 5; j++) {
  setTimeout(
    (function (a) {
      return function () {
        console.log(`iteration ${a + 1} has i `, a);
      };
    })(j),
    100
  );
}

for (let i = 0; i < 5; i++) {
  setTimeout(() => {
    console.log(`iteration ${i + 1} has i`, i);
  }, 1000);
}
