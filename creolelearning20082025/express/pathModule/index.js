const path = require('path');

/**
 * Path helpers in Node.js
 */

// 👉 Path of the current file & directory
console.log('__dirname      ', __dirname);   // folder where current file lives
console.log('__filename     ', __filename); // full path including file name
console.log('process.cwd()  ', process.cwd()); // where Node.js was started (may differ from __dirname)

// 👉 Base name (file name only, with extension)
const basename = path.basename('../files/anotherFileSync.txt');
console.log("path.basename('../files/anotherFileSync.txt') ", basename);

const curbasename = path.basename(__filename);
console.log('path.basename(__filename) ', curbasename);

// 👉 Base name without extension
console.log("path.basename(__filename, '.js') ", path.basename(__filename, '.js'));

// 👉 Directory name
const dirname = path.dirname('../files/candidate-46.pdf');
console.log("path.dirname('../files/candidate-46.pdf') ", dirname);

const curdirname = path.dirname(__filename);
console.log('path.dirname(__filename) ', curdirname);

// 👉 File extension
const extname = path.extname('../files/candidate-46.pdf');
console.log("path.extname('../files/candidate-46.pdf') ", extname);

const curextname = path.extname(__filename);
console.log('path.extname(__filename) ', curextname);

// 👉 Extract just the file name using path.sep
const filename = __filename.split(path.sep).pop();
console.log("__filename.split(path.sep).pop() ", filename);

// 👉 Entry point of the app
console.log('require.main.filename ', require.main.filename);

// 👉 Join paths safely
const pathjoin = path.join(__dirname, 'data', 'newFile.txt');
console.log("path.join(__dirname, 'data', 'newFile.txt') ", pathjoin);

// 👉 Resolve relative to absolute
console.log("path.resolve('data', 'newFile.txt') ", path.resolve('data', 'newFile.txt'));

// 👉 Normalize messy paths
console.log("path.normalize('/foo/bar//baz/asdf/quux/..') ", path.normalize('/foo/bar//baz/asdf/quux/..'));

// 👉 Parse path into object { root, dir, base, ext, name }
console.log('path.parse(__filename) ', path.parse(__filename));

// 👉 Format path object back into string
const parsed = path.parse(__filename);
console.log('path.format(parsed) ', path.format(parsed));
