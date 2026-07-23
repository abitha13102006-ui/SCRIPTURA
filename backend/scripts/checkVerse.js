// scripts/checkVerse.js
require("dotenv").config();

const connectDB = require("../src/config/db");
const BibleVerse = require("../src/models/BibleVerse");

const run = async () => {
  await connectDB();

  const verse = await BibleVerse.findOne({
    book: "psalms",
    chapter: 23,
    verse: 1
  });

  console.log(verse);

  process.exit();
};

run();