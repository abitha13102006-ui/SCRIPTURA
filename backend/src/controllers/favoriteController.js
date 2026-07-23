const Favorite = require("../models/Favorite");
const BibleVerse = require("../models/BibleVerse");

const addFavorite = async (req, res) => {
  try {
    const { book, chapter, verse } = req.body;
    const existingFavorite = await Favorite.findOne({
  user: req.user.id,
  book,
  chapter,
  verse,
});

if (existingFavorite) {
  return res.status(400).json({
    message: "Verse already in favorites",
  });
}

    const favorite = await Favorite.create({
      user: req.user.id,
      book,
      chapter,
      verse,
    });

    res.status(201).json({
      message: "Favorite added successfully",
      favorite,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({
      user: req.user.id,
    });
    const result = [];

for (const favorite of favorites) {
 const verse = await BibleVerse.findOne({
  book: favorite.book,
  chapter: favorite.chapter,
  verse: favorite.verse,
});
result.push({
  _id: favorite._id,
  book: favorite.book,
  chapter: favorite.chapter,
  verse: favorite.verse,
  text: verse.text,
});
}

   res.status(200).json(result);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const deleteFavorite = async (req, res) => {
  try {

    const favorite =
      await Favorite.findOneAndDelete({
        _id: req.params.id,
        user: req.user.id,
      });

    if (!favorite) {
      return res.status(404).json({
        message: "Favorite not found",
      });
    }

    res.status(200).json({
      message: "Favorite deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  

  }
  };

module.exports = {
  addFavorite,
   getFavorites,
   deleteFavorite,
};