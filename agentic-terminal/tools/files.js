const fs = require("fs");
const path = require("path");

function saveFile(filename, content) {
  const filePath = path.join("./storage/files", filename);
  fs.mkdirSync("./storage/files", { recursive: true });
  fs.writeFileSync(filePath, content);
  return `Saved file: ${filePath}`;
}

module.exports = { saveFile };
