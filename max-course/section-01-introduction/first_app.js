// The first program
console.log("Hello from Node.js");

//Write to a file

const fs = require('fs');

fs.writeFileSync('hello.txt', "Hello from Node.js again.");