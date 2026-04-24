// Source: https://nodejs.org/api/http.html#httpgetoptions-callback

const http = require('http');

const url = process.argv[2];

http.get(url, function callback(response) {
    
    // Convert the raw Buffer data into readable Strings
    response.setEncoding('utf8');

    // an empty string variable to collect all chunks of data
    
    let completeData = '';

    
    response.on('data', function(chunk) {
        completeData += chunk;
    });

    
    response.on('end', function() {
        // Print the number of characters
        console.log(completeData.length);
        
        // Print the complete string of characters
        console.log(completeData);
    });


    response.on('error', function(error) {
        console.error(error);
    });
    
}).on('error', function(error) {
    // Catches errors if the URL is completely broken
    console.error("Request Error: " + error.message);
});