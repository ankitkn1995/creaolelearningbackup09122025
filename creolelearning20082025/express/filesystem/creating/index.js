// Creating files
/**
 * fs.appendFile(path,data,[options],callback)
 *
 * fs.promise.appendFile(path,data,[options])
 **/
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '../../files');
const filePath = path.join(dir, 'arun-resume');
console.log('1.File creation start asynchronously');
fs.appendFile(filePath, 'Append new content', function (err) {
  if (err) throw err;
  console.log('2.File created/updated!');
});
console.log('3.Asynchrounos file creation done');
console.log('4.Synchronous file creation strat');
const filePathSync = path.join(dir, 'sync-arun-resume');
fs.appendFileSync(filePathSync, 'Append new content');
console.log('5.synchronous file creation done');

/**
 * fs.open(path,flags,[mode],callback)
 * fs.promise.open(path,flags,[mode])
 */
const filePathOpen = path.join(dir, 'newFile.txt');

fs.open(filePathOpen, 'w', function (err, file) {
  if (err) throw err;
  console.log('File created by open!');
});
const filePathOpenSync = path.join(dir, 'newFileSync.txt');
fs.openSync(filePathOpenSync, 'w');
/**
 *
 * fs.writeFile(file,data,[options],callback)
 * fs.writeFile(file,data,[options])
 */
const filePathWrite = path.join(dir, 'anotherFile.txt');

fs.writeFile(filePathWrite, 'This is new content.', function (err) {
  if (err) throw err;
  console.log('File created/overwritten by write !');
});

const filePathWriteSync = path.join(dir, 'anotherFileSync.txt');
fs.writeFileSync(filePathWriteSync, 'This is new content.');
// Creating directories
/**
 * fs.mkdir(path, [options], callback)
 * fs.promises.mkdir(path, [options])
 *
 */
fs.mkdir('myNewDirectory', { recursive: true }, (err) => {
  if (err) throw err;
  console.log('Directory created!');
});
fs.mkdirSync('myNewDirectorySync', { recursive: true });
