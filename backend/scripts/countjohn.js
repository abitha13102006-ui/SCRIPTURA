require("dotenv").config();

const connectDB = require("../src/config/db");
const BibleVerse = require("../src/models/BibleVerse");

const countJohn = async () => {
  await connectDB();

  const count = await BibleVerse.countDocuments({
    book: "John",
    translation: "WEB",
  });

  console.log("John verses:", count);

  process.exit();
};

countJohn();