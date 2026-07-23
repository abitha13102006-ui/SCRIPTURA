const fs = require("fs");

const verses = JSON.parse(
  fs.readFileSync(
    "./data/Bible/1chronicles.json",
    "utf-8"
  )
);

const actualVerses = verses.filter(
  verse => verse.type === "paragraph text"
);

const seen = new Set();
const duplicates = [];

for (const verse of actualVerses) {
  const key = `${verse.chapterNumber}-${verse.verseNumber}`;

  if (seen.has(key)) {
    duplicates.push(key);
  } else {
    seen.add(key);
  }
}

console.log("Duplicates:");
console.log(duplicates);
console.log("Total duplicates:", duplicates.length);