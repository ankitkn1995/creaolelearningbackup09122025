// To get promise resolvers and rejectors
let resolver, rejector;
const oldPromise = new Promise((resolve, reject) => {
  resolver = resolve;
  rejector = reject;
});

// Attach success and failure handlers
oldPromise
  .then((result) => {
    console.log('Promise Resolved:', result);
  })
  .catch((error) => {
    console.log('Promise Rejected:', error);
  });

// Simulate resolve after 1 second
setTimeout(() => {
  resolver('Resolved');
}, 1000);

// Simulate reject after 2 seconds (will have no effect if already resolved)
setTimeout(() => {
  rejector('Rejected');
}, 2000);

console.log('Old Promise created:', oldPromise);

const { promise, resolve, reject } = Promise.withResolvers();
const newPromise = promise
  .then((result) => {
    console.log('New Promise Resolved:', result);
  })
  .catch((error) => {
    console.log('New Promise Rejected:', error);
  });
// Simulate resolve after 1 second
setTimeout(() => {
  resolve('Resolved');
}, 1000);
// Simulate reject after 2 seconds (will have no effect if already resolved)
setTimeout(() => {
  reject('Rejected');
}, 2000);
console.log('New Promise created:', newPromise);