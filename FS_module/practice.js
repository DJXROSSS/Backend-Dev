const fs = require("fs");

let test = "";

fs.readFile("file.txt", "utf-8", (err, data) => {
  if (err) {
    console.log("Unable to read file");
  } else {
    test = data;
    console.log(test);
  }

  fs.writeFile("first.txt", test, (err) => {
    if (err) {
      console.log("Error writing the file");
    } else {
      console.log("File written succesfully");
    }
  });
});

// readFile(fileName, encoding, callback)
// writeFile(fileName, data, callback)
// appendFile(fileName, data, callback)
// unlink(fileName, callback)
// mkdir(dirName, callback)
// rmdir(dirName, callback)
// they have their sync versions