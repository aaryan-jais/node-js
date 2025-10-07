const http = require('http');

http.createServer((req,resp)=>{
resp.write("<h1>This is aaryan </h1>");
resp.end("hello");
}).listen(4800);


http.createServer((req,resp)=>{
resp.write("<h1>others server</h1>");
resp.end("hello");
}).listen(5800);