const express = require("express");
const app = express();
const userRouter = require("./index3.js");
app.use(express.json);

app.use("/users", userRouter);

app.listen(3000);