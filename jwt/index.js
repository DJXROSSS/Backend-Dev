const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();
const SECRET_KEY = "paimon";
app.use(express.json());

app.post("/user", (req, res) => {
    const user = {
        id:1,
        name:"mukesh",
        age:21,
        city:"noida"
    }

    const token = jwt.sign(user, SECRET_KEY, {expiresIn:"1h"});
    res.json({token});
})

function auth(req,res, next){
    try{
        const token = req.headers.authorization;
        if(!token){
            return res.status(401).json({message:"oopsei"})
        }
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = jwt.verify(token, SECRET_KEY);
        next();
    } catch (err){
        console.log(err);
    } 
}

app.get("/profile", auth, (req, res) => {
    res.json(req.user);
})

app.listen(3000);