const fs = require("fs");
const path = require("path");
require("dotenv").config();

const connectDB = require("../src/config/db");
const BibleVerse = require("../src/models/BibleVerse");

const importBible = async () => {
  try {
    await connectDB();

    const bibleFolder = path.join(
      __dirname,
      "../data/Bible"
    );

    const files = fs.readdirSync(bibleFolder);

    let totalVerses = 0;

    for (const file of files) {
      if (!file.endsWith(".json")) continue;

      const bookName = path.basename(file, ".json");

      console.log(`Importing ${bookName}...`);

      const verses = JSON.parse(
        fs.readFileSync(
          path.join(bibleFolder, file),
          "utf-8"
        )
      );

      const actualVerses = verses.filter(
        verse =>
          verse.type === "paragraph text" ||
          verse.type === "line text"
      );

      const verseMap = {};

      for (const verse of actualVerses) {
        const key = `${verse.chapterNumber}-${verse.verseNumber}`;

        if (!verseMap[key]) {
          verseMap[key] = {
            language: "en",
            translation: "WEB",
            book: bookName,
            chapter: verse.chapterNumber,
            verse: verse.verseNumber,
            text: "",
          };
        }

       if (verse.value && verse.value.trim()) {
  verseMap[key].text += verse.value.trim() + " ";
}
      }

     const formattedVerses = Object.values(verseMap)
  .map(verse => ({
    ...verse,
    text: verse.text.trim(),
  }))
  .filter(verse => verse.text.length > 0);

      await BibleVerse.insertMany(formattedVerses);

      totalVerses += formattedVerses.length;

      console.log(
        `${bookName} imported (${formattedVerses.length} verses)`
      );
    }

    console.log(
      `Bible import completed! Total verses: ${totalVerses}`
    );

    process.exit();

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importBible();