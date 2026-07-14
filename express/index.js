const express = require("express"); //importing express from node modules
const app = express(); // creating the driver opbject
app.use(express.json()); //middleware, helps express handle ceratin things such as json
app.use(express.urlencoded({extended:true}));
const user = { // sample json object
    id:1,
    name:"john",
    email: "johndoe@mail.com"
}

app.get("/", (req, res)=>{
    res.send("home");
})

app.get("/about", (req, res) => {
    res.send("about");
})

app.post("/contact", (req, res) => {
    console.log(req.body);
    res.send("this si homepage for post");
});

app.get("/user", (req, res) =>{ //can directly send json data
    res.send(user);
})

app.get("/users/:id", (req, res)=>{
    const id = req.params.id;
    res.send(`user id is ${id}`);
})

app.get("/search", (req, res)=>{
    const q = req.query;
    res.send(`my name is ${q.name} and I am from ${q.city}`);
})

app.post("/user", (req, res)=>{ //data is taken as raw json
    const name = req.body.name;
    const age = req.body.age;
    const city = req.body.city;
    res.send(`my name is ${name}, I'm ${age} years old and I live in ${city}`);
})

app.get("/status", (req,res)=>{
    res.status(200).send("not found");
})

app.listen(3000, ()=>{
    console.log("server started on 3000");
});