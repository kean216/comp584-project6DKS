const http = require('http');

// Store the 3 URLs provided via the command line in an array 
const urls = [process.argv[2], process.argv[3], process.argv[4]];


const results = [];

// tracks how many requests have completely finished downloading.
let finishedRequests = 0;


function printResults() {
    for (let i = 0; i < 3; i++) {
        console.log(results[i]);
    }
}

// A helper function to handle a single HTTP request, given its index (0, 1, or 2)
function fetchURL(index) {
    http.get(urls[index], function callback(response) {
        response.setEncoding('utf8');
        
        let completeData = '';

        // Collect the chunks as they arrive
        response.on('data', function(chunk) {
            completeData += chunk;
        });

        
        response.on('end', function() {
            // Save the complete string into its exact slot in the array 
            results[index] = completeData;
            
            // Increment our finished tracker
            finishedRequests++;

            // Check if all 3 requests are finally done. 
            if (finishedRequests === 3) {
                printResults();
            }
        });

        response.on('error', function(error) {
            console.error(error);
        });
        
    }).on('error', function(error) {
        console.error("Request Error: " + error.message);
    });
}

// Loop 3 times to kick off all 3 requests 
for (let i = 0; i < 3; i++) {
    fetchURL(i);
}