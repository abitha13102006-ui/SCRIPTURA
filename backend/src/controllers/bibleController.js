const BibleVerse = require("../models/BibleVerse");

// ==============================
// GET SINGLE VERSE
// ==============================
const getVerse = async (req, res) => {
  try {
    const { book, chapter, verse } = req.params;

    const bibleVerse = await BibleVerse.findOne({
      book: book.toLowerCase(),
      chapter: Number(chapter),
      verse: Number(verse),
    });

    if (!bibleVerse) {
      return res.status(404).json({
        message: "Verse not found",
      });
    }

    res.status(200).json(bibleVerse);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==============================
// GET ENTIRE CHAPTER
// ==============================
const getChapter = async (req, res) => {
  try {
    const { book, chapter } = req.params;

    const verses = await BibleVerse.find({
      book: book.toLowerCase(),
      chapter: Number(chapter),
    }).sort({ verse: 1 });

    if (verses.length === 0) {
      return res.status(404).json({
        message: "Chapter not found",
      });
    }

    res.status(200).json(verses);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==============================
// SEARCH VERSES (TEXT INDEX)
// ==============================
const searchVerses = async (req, res) => {
  try {

    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        message: "Search keyword is required",
      });
    }

    const verses = await BibleVerse.find(
      {
        $text: {
          $search: q,
        },
      },
      {
        score: {
          $meta: "textScore",
        },
      }
    )
      .sort({
        score: {
          $meta: "textScore",
        },
      })
      .limit(50);

    res.status(200).json(verses);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// ==============================
// GET ALL BOOKS
// ==============================
const getBooks = async (req, res) => {
  try {

    const books = await BibleVerse.distinct("book");

    books.sort();

    res.status(200).json(books);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  getVerse,
  getChapter,
  searchVerses,
  getBooks,
};