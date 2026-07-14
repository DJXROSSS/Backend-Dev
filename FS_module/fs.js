const fs = require("fs");

//write make file async
fs.writeFile("first.txt"," Hello this is a sample text", (e) => { 
    if(e) throw e;
    console.log("file created");
});

//delete file async
fs.unlink("first.txt", (e) => {
    if(e) throw e;
    console.log("File deleted succesfully");
});

