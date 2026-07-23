require("dotenv").config();

const connectDB = require("../src/config/db");
const BibleVerse = require("../src/models/BibleVerse");

const check = async () => {
  await connectDB();

  const verses = await BibleVerse.find({
    book: "John",
    chapter: 12,
    translation: "WEB",
  }).sort({ verse: 1 });

  verses.forEach(v => {
    console.log(v.verse);
  });

  process.exit();
};

check();