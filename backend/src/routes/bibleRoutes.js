const express = require("express");
const router = express.Router();

const {
  getVerse,
   getChapter,
    searchVerses,
     getBooks,
} = require("../controllers/bibleController");

router.get(
  "/search",
  searchVerses
);
router.get(
  "/books",
  getBooks
);

router.get(
  "/:book/:chapter/:verse",
  getVerse
);

router.get(
  "/:book/:chapter",
  getChapter
);



module.exports = router;