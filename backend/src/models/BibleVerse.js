const mongoose = require("mongoose");

const bibleVerseSchema = new mongoose.Schema({
  language: {
    type: String,
    required: true,
  },

  translation: {
    type: String,
    required: true,
  },

  book: {
    type: String,
    required: true,
  },

  chapter: {
    type: Number,
    required: true,
  },

  verse: {
    type: Number,
    required: true,
  },

  text: {
    type: String,
    required: true,
  },
});
bibleVerseSchema.index(
  {
    translation: 1,
    book: 1,
    chapter: 1,
    verse: 1,
  },
  {
    unique: true,
  }
);
bibleVerseSchema.index({
  text: "text",
});

module.exports = mongoose.model(
  "BibleVerse",
  bibleVerseSchema
);