const querystring = require("querystring");



function userDataSubmit(req,resp){
 let dataBody=[];
  req.on("data", (chunk) => {
    dataBody.push(chunk);
        });

  req.on("end", () => {
    let rawData = Buffer.concat(dataBody).toString();
    let readableData = querystring.parse(rawData);

    
            
            let dataString="My Name is "  +readableData.name+  " My Email Is " +readableData.email
            console.log(dataString);


  })
  resp.write(`<h1>you can get the data`);
}
module.exports=userDataSubmit;