require("dotenv").config();

const connectDB = require("../src/config/db");
const BibleVerse = require("../src/models/BibleVerse");

const check = async () => {
  await connectDB();

  for (let chapter = 1; chapter <= 21; chapter++) {
    const count = await BibleVerse.countDocuments({
      book: "John",
      chapter,
      translation: "WEB",
    });

    console.log(`Chapter ${chapter}: ${count}`);
  }

  process.exit();
};

check();