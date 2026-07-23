const fs = require("fs");
require("dotenv").config();

const connectDB = require("../src/config/db");
const BibleVerse = require("../src/models/BibleVerse");

const importJohn = async () => {
  try {
    await connectDB();

    const verses = JSON.parse(
      fs.readFileSync(
        "./data/bible/john.json",
        "utf-8"
      )
    );

    const actualVerses = verses.filter(
      verse => verse.type === "paragraph text"
    );

    const formattedVerses = actualVerses.map(
      (verse) => ({
        language: "en",
        translation: "WEB",
        book: "John",
        chapter: verse.chapterNumber,
        verse: verse.verseNumber,
        text: verse.value.trim(),
      })
    );

    const result = await BibleVerse.insertMany(
  formattedVerses,
  { ordered: false }
);

console.log(
  `${result.length} verses imported successfully`
);

  } catch (error) {
    console.error(error);
  }
};

importJohn();