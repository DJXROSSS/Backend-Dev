const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
const securityKey = 'my_secret_key';
const blacklist = [];

app.post('/login', (req, res) => {
    const { name, email } = req.body;
    const user = {
        id: 1,
        name: name,
        email: email,
        role: 'admin'
    };
    const token = jwt.sign(user, securityKey, { expiresIn: "1h" });
    res.json({ token });
});

function auth(req, res, next) {
    const token = req.headers.authorization;
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    if (blacklist.includes(token)) {
        return res.status(401).json({ message: "Token is blacklisted" });
    }
    try {
        const decoded = jwt.verify(token, securityKey);
        req.user = decoded;
        req.token = token;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid token" });
    }
}

app.get("/dashboard", auth, (req, res) => {
    res.json({ message: "Welcome to the dashboard", user: req.user });
});

app.get("/profile", auth, (req, res) => {
    res.json({
        id: req.user.id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role
    });
});

function adminOnly(req, res, next) {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: "Forbidden" });
    } 
    next();
}

app.get("/admin", auth, adminOnly, (req, res) => {
    res.json({ message: "Welcome to the admin panel" });
});

app.get("/logout", auth, (req, res) => {
    blacklist.push(req.token);
    res.json({ message: "Logged out successfully" });
});

app.listen(3000);
