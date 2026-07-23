require("dotenv").config();

const connectDB = require("../src/config/db");
const BibleVerse = require("../src/models/BibleVerse");

const run = async () => {
  await connectDB();

  const books = await BibleVerse.distinct("book");

  console.log("Books:");
  console.log(books);

  process.exit();
};

run();
