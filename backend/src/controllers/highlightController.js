const Highlight = require("../models/Highlight");

// ==========================
// ADD HIGHLIGHT
// ==========================
const addHighlight = async (req, res) => {
  try {

    const {
      book,
      chapter,
      verse,
      color,
    } = req.body;

    const existingHighlight =
      await Highlight.findOne({
        user: req.user.id,
        book,
        chapter,
        verse,
      });

    if (existingHighlight) {

      existingHighlight.color = color;

      await existingHighlight.save();

      return res.status(200).json({
        message: "Highlight updated",
        highlight: existingHighlight,
      });

    }

    const highlight =
      await Highlight.create({
        user: req.user.id,
        book,
        chapter,
        verse,
        color,
      });

    res.status(201).json({
      message: "Highlight added",
      highlight,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// ==========================
// GET HIGHLIGHTS
// ==========================
const getHighlights = async (req, res) => {

  try {

    const highlights =
      await Highlight.find({
        user: req.user.id,
      });

    res.status(200).json(highlights);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

// ==========================
// DELETE HIGHLIGHT
// ==========================
const deleteHighlight = async (req, res) => {

  try {

    const highlight =
      await Highlight.findOneAndDelete({
        _id: req.params.id,
        user: req.user.id,
      });

    if (!highlight) {

      return res.status(404).json({
        message: "Highlight not found",
      });

    }

    res.status(200).json({
      message: "Highlight removed",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

module.exports = {
  addHighlight,
  getHighlights,
  deleteHighlight,
};