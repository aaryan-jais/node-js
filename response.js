const http = require('http');
const age=29;

const server=http.createServer((req,resp)=>{
resp.setHeader("Content-Type", "text/html");
// resp.write("<h2>This is aaryan </h2>");

resp.write(`
    <html>
<title> first node js</title>
    <head>
    <body>
    <h1>this is heading</h1>
    <p>this is paragraph</p>
    <h2>`+new Date+`</h2>

    </body


    </head>


    </html>
    
    
    `)
resp.end();
// process.exit();
})

server.listen(4800);


