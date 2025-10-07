


const http = require('http');

const arg = process.argv;
// console.log(arg[2])
const port =arg[2];

http.createServer((req,resp)=>{
resp.write("<h1>This is aaryan </h1>");
resp.end();
}).listen(port);


