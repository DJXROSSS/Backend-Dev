const http = require("http");

const server = http.createServer((req, res) => {
    // console.log(req.method);
    // console.log(req.url);
    // console.log(req.headers);
    if(req.url == "/"){
        
    } else if(req.url == "/about"){

    } else if(req.url == "/")
    res.write("vadyanitsa")
    res.end("hello world");
});
// creates the server instance and handles it through call back.

server.listen(3000, ()=>{
    console.log("server is running on port http:/localhost/3000");
});