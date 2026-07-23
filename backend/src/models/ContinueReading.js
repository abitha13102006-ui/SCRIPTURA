const mongoose = require("mongoose");

const continueReadingSchema = new mongoose.Schema(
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
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "ContinueReading",
  continueReadingSchema
);