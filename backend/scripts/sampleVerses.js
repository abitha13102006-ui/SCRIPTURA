require("dotenv").config();

const connectDB = require("../src/config/db");
const BibleVerse = require("../src/models/BibleVerse");

const run = async () => {
  await connectDB();

  const verses = await BibleVerse.aggregate([
    { $sample: { size: 20 } }
  ]);

  console.log(verses);

  process.exit();
};

run();