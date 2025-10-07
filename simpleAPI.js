const http = require( 'http' );
const usersData=[

    {
        name:'Aaryan',
        age:30,
        email:'aaryan@test.com'
    },
        {
        name:'Anil',
        age:40,
        email:'anil@test.com'
    },
        {
        name:'Amit',
        age:20,
        email:'amit@test.com'
    }

]

http.createServer((req, resp) =>{
    resp.setHeader("Content-Type", 'application/json');

    resp.write(JSON.stringify(usersData));
    resp.end();

}).listen(6100)