//well make rest apis now by using crud oprtstion
//crud - create, read, update, delte

const express = require("express");
const fs = require("fs");
const users = require("./MOCK_DATA.json");
const app = express();

app.use(express.json());

app.get("/users", (req, res)=>{
    const names = users.map(user => user.first_name);
    res.json(names);
})

app.get("/api/users", (req, res) => {
    res.json(users);
});

app.get("/api/users/:id", (req, res) => {
    const id = req.params.id;
    const user = users.find(u=>u.id == id);
    if(!user){
        return res.status(404).json({message:"user not found"});
    }else {
        return res.status(200).json(user);
    }
})

app.post("/api/users", (req, res) => {
    const newUser = {
        id:users.length+1,
        ...req.body //... are userd to append the data from req
    }
    users.push(newUser);
    fs.writeFile("MOCK_DATA.json", JSON.stringify(users), (err) =>{
        if(err){
            return res.status(500).json({message:"Cannot add new User"});
        } else {
            return res.status(200).json({message:"user added"})
        }
    })
    // res.send("new user added succefully");
    // res.json(users);
})

app.patch("/api/users/:id", (req, res) => {
    const id = req.params.id;
    const body = req.body;
    const userIdx = users.findIndex(u=>u.id==id);
    if(userIdx == -1){
        return res.status(404).json({message:"User not found"});
    }
    users[userIdx] = {
        ...users[userIdx],...body
    }
    fs.writeFile("MOCK_DATA.json", JSON.stringify(users), (err) => {
        if(err){
            return res.status(500).json({message:"User cannot be updated"});
        }
        return res.status(200).json({message:"user update succesfully", user: users[userIdx]});
    })
})

app.listen(3000);