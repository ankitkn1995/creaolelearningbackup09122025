function maybeRiskySyncFunction(shouldThrow) {
  if (shouldThrow) {
    throw new Error('Synchronous error occurred!');
  }
  return 'Data received';
}
// try {
//   Promise.resolve().then(() => {
//     return maybeRiskySyncFunction(true);
//   });
// } catch (error) {
//   console.log('Caught (Before):', e.message);
// }

Promise.try(() => maybeRiskySyncFunction(true))
  .then((result) => console.log('Result (After):', result))
  .catch((error) => console.error('Caught (After):', error.message));
