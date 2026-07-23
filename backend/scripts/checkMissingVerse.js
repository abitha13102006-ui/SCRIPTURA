const fs = require("fs");

const verses = JSON.parse(
  fs.readFileSync(
    "./data/bible/john.json",
    "utf-8"
  )
);

const actualVerses = verses.filter(
  verse => verse.type === "paragraph text"
);

const john1240 = actualVerses.filter(
  verse =>
    verse.chapterNumber === 12 &&
    verse.verseNumber === 40
);

console.log(john1240);