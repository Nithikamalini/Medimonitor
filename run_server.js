const { spawn } = require('child_process');
const fs = require('fs');

const logFile = fs.createWriteStream('server.log', { flags: 'a' });
const server = spawn('node', ['server.js']);

server.stdout.pipe(logFile);
server.stderr.pipe(logFile);

console.log('Server process started. Output redirected to server.log');
process.exit(0);
