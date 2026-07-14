# Express in Node.js

Express is a simple and popular Node.js framework used to build web servers and APIs.
It makes it easier to handle routes, requests, responses, and middleware.

## Install Express

```bash
npm install express
```

## Import Express

```js
const express = require("express");
const app = express();
```

## Basic setup

Express apps usually need JSON and form-data middleware.

```js
const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
```

## What Express helps with

You can use Express to:

- create routes
- send text, HTML, or JSON responses
- read request body data
- read route params and query params
- build CRUD APIs

## Basic routing

### GET route

```js
app.get("/", (req, res) => {
  res.send("Home page");
});
```

### POST route

```js
app.post("/contact", (req, res) => {
  console.log(req.body);
  res.send("Form data received");
});
```

### Route params

```js
app.get("/users/:id", (req, res) => {
  res.send(`User id is ${req.params.id}`);
});
```

### Query params

```js
app.get("/search", (req, res) => {
  res.send(`Name: ${req.query.name}, City: ${req.query.city}`);
});
```

## Common Express terms

### Request and response

- `req` contains the data coming from the client
- `res` is used to send data back to the client

### Middleware

Middleware runs before the final route handler.
It is often used for logging, JSON parsing, authentication, and validation.

```js
app.use(express.json());
```

## CRUD operations

CRUD means:

- Create
- Read
- Update
- Delete

A common way to practice CRUD in Express is by using an array as a fake database.

```js
const express = require("express");
const app = express();

app.use(express.json());

let users = [
  { id: 1, name: "John" },
  { id: 2, name: "Mary" }
];

// Create
app.post("/users", (req, res) => {
  const newUser = { id: users.length + 1, name: req.body.name };
  users.push(newUser);
  res.status(201).json(newUser);
});

// Read all
app.get("/users", (req, res) => {
  res.json(users);
});

// Read one
app.get("/users/:id", (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).send("User not found");
  res.json(user);
});

// Update
app.put("/users/:id", (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).send("User not found");

  user.name = req.body.name;
  res.json(user);
});

// Delete
app.delete("/users/:id", (req, res) => {
  users = users.filter((u) => u.id !== Number(req.params.id));
  res.send("User deleted");
});
```

## Example from this folder

The `index.js` file in this folder shows some basic Express concepts:

- `app.get()` for routes
- `app.post()` for form and JSON data
- `req.params` for route values
- `req.query` for search values
- `res.status()` for response status codes

```js
const express = require("express");
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const user = {
  id: 1,
  name: "john",
  email: "johndoe@mail.com"
};

app.get("/", (req, res) => {
  res.send("home");
});

app.get("/about", (req, res) => {
  res.send("about");
});

app.post("/contact", (req, res) => {
  console.log(req.body);
  res.send("this si homepage for post");
});

app.get("/user", (req, res) => {
  res.send(user);
});

app.get("/users/:id", (req, res) => {
  const id = req.params.id;
  res.send(`user id is ${id}`);
});

app.get("/search", (req, res) => {
  const q = req.query;
  res.send(`my name is ${q.name} and I am from ${q.city}`);
});

app.post("/user", (req, res) => {
  const name = req.body.name;
  const age = req.body.age;
  const city = req.body.city;
  res.send(`my name is ${name}, I'm ${age} years old and I live in ${city}`);
});

app.get("/status", (req, res) => {
  res.status(200).send("not found");
});

app.listen(3000, () => {
  console.log("server started on 3000");
});
```

## Summary

Express is a lightweight framework that helps you build APIs quickly.
It is a good choice for learning routes, middleware, and CRUD operations in Node.js.
