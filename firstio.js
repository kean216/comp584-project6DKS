
//import the 'fs' module to read files from the computer.
const fs = require('fs');

const fileBuffer = fs.readFileSync(process.argv[2]);

// We convert the Buffer to a readable String.
const fileString = fileBuffer.toString();

// To count the number of newlines, we split the string into an array every time there is a newline character
// If a file has 3 lines, splitting it creates an array of 4 pieces. 
// the number of newlines is always the array length minus 1.
const newlines = fileString.split('\n').length - 1;

console.log(newlines);