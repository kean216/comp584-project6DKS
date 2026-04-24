// source: https://nodejs.org/api/fs.html#fscreatereadstreampath-options

const http = require('http');
const fs = require('fs');

// Grab the port and file path from the command line arguments
const port = Number(process.argv[2]);
const filePath = process.argv[3];

// Create the HTTP server
const server = http.createServer(function callback(request, response) {
    

    response.writeHead(200, { 'content-type': 'text/plain' });

    const fileStream = fs.createReadStream(filePath);


    fileStream.pipe(response);
});

// Start the server listening on the provided port
server.listen(port);