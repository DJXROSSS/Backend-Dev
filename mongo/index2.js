const express = require("express");
const mongoose = require("mongoose");
const app = new express();
app.use(express.json());
const connectDB = require("./index.js");

// connectDB();

const userSchema = new mongoose.Schema({
    name: "String",
    age: "String",
    city:"String",
})

const User = mongoose.model("user", userSchema);

app.post("/users", async(req, res)=>{
    const user = await User.create(req.body);
    console.log("User added");
    res.json({"message":"user added"});
});

app.get("/users", async(req, res)=>{
    const users = await User.find();
    res.json(users);
});

app.get("/users/:id", async(req, res)=>{
    const id = req.params.id;
    const user = await User.find();
    res.json(user);
});

app.put("/users/:id", async(req, res) => {
    const user = await User.findById(req.params.id, req.body, {new:true});
    res.json({"message":"user updated"});
})

app.listen(3000, ()=>{
    console.log("localhost active");
})