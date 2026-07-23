require("dotenv").config();

const connectDB = require("../src/config/db");
const BibleVerse = require("../src/models/BibleVerse");

const clearBible = async () => {
  await connectDB();

  const result = await BibleVerse.deleteMany({});

  console.log("Deleted:", result.deletedCount);

  process.exit();
};

clearBible();