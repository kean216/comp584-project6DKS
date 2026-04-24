// source: https://www.npmjs.com/package/through2-map

const http = require('http');

// Import third-party package via npm
const map = require('through2-map');

const port = Number(process.argv[2]);

// Create the HTTP server
const server = http.createServer(function callback(request, response) {
    
    if (request.method !== 'POST') {
        return response.end('Please send a POST request.\n');
    }

 
    request.pipe(map(function (chunk) {
        return chunk.toString().toUpperCase();
    })).pipe(response);
    
});

// Start listening for traffic on the provided port
server.listen(port);