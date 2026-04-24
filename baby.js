
let sum = 0;

// The first two elements in process.argv are 'node' and the file path.
// The actual arguments provided by the user start at index 2.
for (let i = 2; i < process.argv.length; i++) {

    // use Number() to convert the string to a math number before adding it.
    sum += Number(process.argv[i]);
}


console.log(sum);