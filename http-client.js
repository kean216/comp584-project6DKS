// source: https://nodejs.org/api/http.html#httpgetoptions-callback

const http = require('http');

// The URL wanted to request is passed as the first command-line argument.
const url = process.argv[2];


// It takes the URL and a callback function that handles the response from the server.
http.get(url, function callback(response) {
    
    
    response.setEncoding('utf8');

   
    response.on('data', function(chunk) {
        console.log(chunk);
    });

   
    response.on('error', function(error) {
        console.error(error);
    });
    
}).on('error', function(error) {

    console.error("Request Error: " + error.message);
});