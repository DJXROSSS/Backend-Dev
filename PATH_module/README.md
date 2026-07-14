# Path Module in Node.js

The `path` module is a built-in Node.js module used to work with file and folder paths.
It helps you join, split, and find parts of a path in a safe way.

## Import the Path module

```js
const path = require("path");
```

## Why use it?

You can use the `path` module when you want to:

- get the file name from a path
- get the folder name from a path
- get the file extension
- join multiple path parts
- find relative paths

## Common methods

### 1. Get the folder name

`path.dirname()` returns the directory part of a path.

```js
const path = require("path");

console.log(path.dirname("D:\\Code\\BridgeLabz\\FS_module\\first.txt"));
```

### 2. Get the file name

`path.basename()` returns only the file name from a path.

```js
const path = require("path");

console.log(path.basename("D:\\Code\\BridgeLabz\\FS_module\\first.txt"));
```

### 3. Get the file extension

`path.extname()` returns the extension of a file.

```js
const path = require("path");

console.log(path.extname("D:\\Code\\BridgeLabz\\FS_module\\first.txt"));
```

### 4. Join path parts

`path.join()` combines multiple path parts into one path.

```js
const path = require("path");

console.log(path.join("Code", "BridgeLabz", "FS_module", "first.txt"));
```

### 5. Get a relative path

`path.relative()` gives the relative path from one location to another.

```js
const path = require("path");

console.log(path.relative("D:\\Code\\BridgeLabz\\FS_module", "D:\\Code\\BridgeLabz\\PATH_module"));
```

## Example from this folder

The `path.js` file in this folder shows a simple example of `path.join()`.

```js
const path = require("path");

console.log(path.join("Code", "BridgeLabz", "FS_module", "first.text"));
```

## Summary

The `path` module makes path handling easier and safer in Node.js.
It is commonly used when working with files and folders.
