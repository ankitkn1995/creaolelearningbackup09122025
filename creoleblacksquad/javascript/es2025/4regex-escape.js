const userInput = 'item(1).count*?';
const text = `The count is item(1).count*? for all items.`;
// Before: Manual escaping function (simplified)
function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
const patternBefore = new RegExp(escapeRegExp(userInput), 'g');
console.log(patternBefore);
console.log('Before:', text.replaceAll(patternBefore, 'MATCHED'));
// After: Built-in method
const patternAfter = new RegExp(RegExp.escape(userInput), 'g');
console.log('After:', text.replaceAll(patternAfter, 'MATCHED'));
