const mongoose = require("mongoose");
const express = require("express");

async function connectDB() {
    try{
        await mongoose.connect("mongodb://localhost:27017/icp");
        console.log("DB conntected");
    } catch (err) {
        console.log(err);
        process.exit(1);
    }
}

// connectDB();
module.exports = connectDB();