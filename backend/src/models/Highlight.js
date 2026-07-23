const mongoose = require("mongoose");

const highlightSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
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

    color: {
      type: String,
      default: "#FFF176", // Yellow
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Highlight",
  highlightSchema
);