const fs = require("fs");

const verses = JSON.parse(
  fs.readFileSync("./data/Bible/psalms.json", "utf8")
);

const types = [...new Set(verses.map(v => v.type))];

console.log(types);