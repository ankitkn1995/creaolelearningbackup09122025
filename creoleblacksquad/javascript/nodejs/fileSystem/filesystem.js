import fs from "fs";

console.log("Current working directory:", process.cwd());

// ✅ Asynchronous Read
fs.readFile("./file1.txt", "utf8", (err, data) => {
  if (err) {
    console.log("Async Error:", err);
  } else {
    console.log(data, "async file read");
  }
});

// ✅ Synchronous Read
try {
  const data = fs.readFileSync("./file1.txt", "utf8");
  console.log(data, "sync file read");
} catch (err) {
  console.log("Sync Error:", err);
}
