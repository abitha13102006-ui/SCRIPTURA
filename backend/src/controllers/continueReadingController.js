const ContinueReading = require("../models/ContinueReading");

const saveContinueReading = async (req, res) => {
  try {

    const { book, chapter, verse } = req.body;

    const reading =
      await ContinueReading.findOneAndUpdate(
        {
          user: req.user.id,
        },
        {
          book,
          chapter,
          verse,
        },
        {
          new: true,
          upsert: true,
        }
      );

    res.status(200).json({
      message: "Continue reading saved",
      reading,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

const getContinueReading = async (req, res) => {
  try {

    const reading =
      await ContinueReading.findOne({
        user: req.user.id,
      });

    res.json(reading);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  saveContinueReading,
  getContinueReading,
};