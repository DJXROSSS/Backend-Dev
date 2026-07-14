# OS Module in Node.js

The `os` module is a built-in Node.js module that gives information about your operating system.
It is useful when you want to know details like platform, CPU, memory, and home directory.

## Import the OS module

```js
const os = require("os");
```

## Why use it?

You can use the `os` module when you want to:

- check the operating system
- see CPU details
- check free and total memory
- find the home directory
- get the system uptime

## Common methods

### 1. Check the platform

`os.platform()` tells you which operating system is running.

```js
const os = require("os");

console.log(os.platform());
```

### 2. Check CPU details

`os.cpus()` returns information about the CPU cores.

```js
const os = require("os");

console.log(os.cpus());
```

### 3. Check free memory

`os.freemem()` returns the free memory in bytes.

```js
const os = require("os");

console.log(os.freemem());
```

### 4. Check total memory

`os.totalmem()` returns the total memory in bytes.

```js
const os = require("os");

console.log(os.totalmem());
```

### 5. Get the home directory

`os.homedir()` returns the path of the current user's home folder.

```js
const os = require("os");

console.log(os.homedir());
```

### 6. Get system uptime

`os.uptime()` shows how long the system has been running in seconds.

```js
const os = require("os");

console.log(os.uptime());
```

## Example from this folder

The `os.js` file in this folder shows a few simple examples:

- `os.platform()` to print the operating system name
- `os.cpus()` to print CPU information
- `os.freemem()` to print free memory

```js
const { log } = require("console");
const os = require("os");

console.log(os.platform());
console.log(os.cpus());
console.log(os.freemem());
```

## Summary

The `os` module is useful when you need basic system information in Node.js.
It is easy to use and helps you understand the machine your program is running on.
