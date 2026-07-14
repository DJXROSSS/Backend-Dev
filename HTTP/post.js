const http = require("http");

const server = http.createServer((req, res)=>{
    if(req.method == "POST"){
        let body = "";
        req.on("data", (chunk)=>{
            body += chunk;
        })
        req.on("end", ()=>{
            console.log(body);
            res.end("data has been recieved sucessfully");
        })
    }
});

server.listen(3300, ()=>{
    console.log("server running at 3300");
})