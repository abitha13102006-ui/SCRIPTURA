const mongoose = require("mongoose");

const ebenezerSchema = new mongoose.Schema(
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

    translation: {
      type: String,
      default: "WEB",
    },
    
    verseText: {
  type: String,
  required: true,
},

    season: {
  type: String,
  required: true,
  trim: true,
},

    title: {
      type: String,
      required: true,
      trim: true,
    },

    reason: {
      type: String,
      required: true,
      trim: true,
    },

    prayer: {
      type: String,
      default: "",
      trim: true,
    },

    reflection: {
      type: String,
      default: "",
      trim: true,
    },

    status: {
      type: String,
      enum: ["waiting", "answered"],
      default: "waiting",
    },

    answeredAt: {
      type: Date,
    },

    reminderEnabled: {
      type: Boolean,
      default: true,
    },

    reminderCount: {
      type: Number,
      default: 0,
    },

    lastReminder: {
      type: Date,
    },

    archived: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Ebenezer", ebenezerSchema);