const fs = require('fs');
const port = 5005;
const http = require('http');

console.log('Testing port 5005...');
const server = http.createServer((req, res) => {
    res.end('OK');
});

server.listen(port, () => {
    console.log('Port 5005 is available and working!');
    process.exit(0);
});

server.on('error', (err) => {
    console.log('Error starting server:', err.message);
    process.exit(1);
});
