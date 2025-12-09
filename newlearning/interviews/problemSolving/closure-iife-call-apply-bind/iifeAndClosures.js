(function () {
  let click = 0;
  document.getElementById('action-click').addEventListener('click', () => {
    click++;
    console.log(`Button clicked ${click} tim`);
  });
})();

console.log(window.click)