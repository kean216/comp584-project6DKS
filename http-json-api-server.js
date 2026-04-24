// source: https://nodejs.org/api/url.html#the-whatwg-url-api

const http = require('http');

function parseTime(date) {
    return {
        hour: date.getHours(),
        minute: date.getMinutes(),
        second: date.getSeconds()
    };
}

// Helper function to format the Date object 
function unixTime(date) {
    return {
        unixtime: date.getTime()
    };
}

// Create the HTTP server
const server = http.createServer(function callback(req, res) {
    
    const parsedUrl = new URL(req.url, 'http://localhost');
    
    // Extract the 'iso' value from the query string 
    const isoString = parsedUrl.searchParams.get('iso');
    
    // Convert that raw ISO string into a real JavaScript Date object
    const date = new Date(isoString);

    let result;

    
    if (parsedUrl.pathname === '/api/parsetime') {
        result = parseTime(date);
    } else if (parsedUrl.pathname === '/api/unixtime') {
        result = unixTime(date);
    }

    
    if (result) {
        
        res.writeHead(200, { 'Content-Type': 'application/json' });
        
        // convert JavaScript object into a JSON string before sending it
        res.end(JSON.stringify(result));
    } else {
        res.writeHead(404);
        res.end();
    }
});

// Grab the port from the command line and start listening
const port = Number(process.argv[2]);
server.listen(port);