const http = require('http');
const fs = require('fs');
const querystring = require("querystring");

http.createServer((req,resp)=>{

      fs.readFile('html/form.html','utf-8', (err,data)=>{
    if (err) {
        resp.writeHead(500,{"Content-type":"text/plain"})
        resp.writable('internal server error');
       
        return;
    }
    resp.writeHead(200,{"Content-type":"text/html"})

     if (req.url=='/'){
    resp.write(data);
     }
    else if (req.url=='/submit'){

        let dataBody=[];
  req.on("data", (chunk) => {
    dataBody.push(chunk);
        });

  req.on("end", () => {
    let rawData = Buffer.concat(dataBody).toString();
    let readableData = querystring.parse(rawData);

    
            
            let dataString="My NAME IS" +readableData.name+ "My Email Is "+readableData.email
            console.log(dataString);
            fs.writeFileSync("text/" +readableData.name+ ".txt", dataString);
            console.log("FILE CREATED");
        })
    
resp.write('<h1>Data submited</h1>');
    }
resp.end()
      });
}).listen(5900)