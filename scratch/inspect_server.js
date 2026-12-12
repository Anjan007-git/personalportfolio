const fs = require('fs');

const serverJs = fs.readFileSync('server.js', 'utf8');
console.log(serverJs);
