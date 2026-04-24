// Source: https://nodejs.org/api/net.html#netcreateserveroptions-connectionlistener

const net = require('net');

// A simple helper function to add a leading zero to single-digit numbers.
function zeroFill(number) {
    return (number < 10 ? '0' : '') + number;
}

// Create the TCP server. 
const server = net.createServer(function listener(socket) {
    
    // Get the current date and time
    const now = new Date();

    const year = now.getFullYear();
    const month = zeroFill(now.getMonth() + 1);
    const day = zeroFill(now.getDate());
    const hours = zeroFill(now.getHours());
    const minutes = zeroFill(now.getMinutes());

    const dateString = `${year}-${month}-${day} ${hours}:${minutes}\n`;

    // Send the string to the client and immediately close the pipeline.
    socket.end(dateString);
});

// Grab the port number from the command line arguments
const port = Number(process.argv[2]);

// Tell the server to start listening for traffic on that specific port
server.listen(port);