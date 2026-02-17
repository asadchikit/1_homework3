const fs = require("fs");
const path = require("path");
const os = require("os");

fs.writeFileSync("hello.txt", "Hello, Node.js!");

const data = fs.readFileSync("hello.txt", "utf8");
console.log(data);

const file = path.join(__dirname, "hello.txt");
console.log(file);

console.log(os.platform());
console.log(os.arch());
