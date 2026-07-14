# FS Module in Node.js

The `fs` module is a built-in Node.js module used to work with files and folders.
It helps you read, create, update, delete, and check files on your system.

## Import the fs module

```js
const fs = require("fs");
```

## Why use it?

You can use the `fs` module when you want to:

- create a file
- read file content
- update a file
- delete a file
- check if a file exists

## Common methods

### 1. Create or write a file

`fs.writeFile()` creates a file if it does not exist. If the file already exists, it replaces the content.

```js
const fs = require("fs");

fs.writeFile("first.txt", "Hello from Node.js", (err) => {
  if (err) throw err;
  console.log("File created successfully");
});
```

### 2. Read a file

`fs.readFile()` reads the content of a file.

```js
const fs = require("fs");

fs.readFile("first.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});
```

### 3. Append data to a file

`fs.appendFile()` adds new content to the end of a file.

```js
const fs = require("fs");

fs.appendFile("first.txt", "\nThis is new content", (err) => {
  if (err) throw err;
  console.log("Data added successfully");
});
```

### 4. Delete a file

`fs.unlink()` removes a file.

```js
const fs = require("fs");

fs.unlink("first.txt", (err) => {
  if (err) throw err;
  console.log("File deleted successfully");
});
```

### 5. Check if a file exists

`fs.existsSync()` returns `true` if the file is available, otherwise `false`.

```js
const fs = require("fs");

if (fs.existsSync("first.txt")) {
  console.log("File exists");
} else {
  console.log("File does not exist");
}
```

## Synchronous vs Asynchronous

Node.js provides both synchronous and asynchronous methods.

- Asynchronous methods use callbacks and do not block the program.
- Synchronous methods run one by one and block the program until finished.

### Example of synchronous write

```js
const fs = require("fs");

fs.writeFileSync("first.txt", "Hello Sync World");
console.log("File written");
```

## Example from this folder

The `fs.js` file in this folder shows two simple tasks:

- creating a file with `fs.writeFile()`
- deleting a file with `fs.unlink()`

```js
const fs = require("fs");

fs.writeFile("first.txt", " Hello this is a sample text", (e) => {
  if (e) throw e;
  console.log("file created");
});

fs.unlink("first.txt", (e) => {
  if (e) throw e;
  console.log("File deleted succesfully");
});
```

## Summary

The `fs` module is a simple and powerful way to handle files in Node.js.
It is commonly used in backend applications for file operations.
