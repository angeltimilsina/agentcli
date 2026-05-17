const { execSync } = require("child_process");

function runShell(command) {
  const output = execSync(command, { encoding: "utf-8" });
  return output;
}

module.exports = { runShell };
