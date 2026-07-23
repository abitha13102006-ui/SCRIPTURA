const Ebenezer = require("../models/Ebenezer");

// ===========================
// CREATE EBENEZER
// ===========================
const createEbenezer = async (req, res) => {
  try {
    const ebenezer = await Ebenezer.create({
      user: req.user.id,
      ...req.body,
    });

    res.status(201).json({
      message: "Ebenezer created successfully.",
      ebenezer,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ===========================
// GET ALL EBENEZERS
// ===========================
const getEbenezers = async (req, res) => {
  try {
    const ebenezers = await Ebenezer.find({
      user: req.user.id,
      archived: false,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json(ebenezers);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ===========================
// UPDATE EBENEZER
// ===========================
const updateEbenezer = async (req, res) => {
  try {
    const ebenezer = await Ebenezer.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      req.body,
      {
        new: true,
      }
    );

    if (!ebenezer) {
      return res.status(404).json({
        message: "Ebenezer not found.",
      });
    }

    res.status(200).json({
      message: "Ebenezer updated.",
      ebenezer,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ===========================
// DELETE (ARCHIVE)
// ===========================
const archiveEbenezer = async (req, res) => {
  try {
    const ebenezer = await Ebenezer.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        archived: true,
      },
      {
        new: true,
      }
    );

    if (!ebenezer) {
      return res.status(404).json({
        message: "Ebenezer not found.",
      });
    }

    res.status(200).json({
      message: "Ebenezer archived successfully.",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// ===========================
// TODAY REMEMBER
// ===========================
// ===========================
// REMEMBER HIS FAITHFULNESS TODAY
// ===========================
const getTodayEbenezers = async (req, res) => {
  try {

    const today = new Date();

    const month = today.getMonth();
    const day = today.getDate();

    // Get all active Ebenezers of this user
    const ebenezers = await Ebenezer.find({
      user: req.user.id,
      archived: false,
    }).sort({
      createdAt: -1,
    });

    // ===========================
    // Priority 1
    // Same Month & Day
    // ===========================

    const sameDayStone = ebenezers.find((stone) => {

      const created = new Date(stone.createdAt);

      return (
        created.getMonth() === month &&
        created.getDate() === day
      );

    });

    if (sameDayStone) {
      return res.status(200).json(sameDayStone);
    }

    // ===========================
    // Priority 2
    // Latest Answered Prayer
    // ===========================

    const answeredStone = ebenezers.find(
      (stone) => stone.status === "answered"
    );

    if (answeredStone) {
      return res.status(200).json(answeredStone);
    }

    // ===========================
    // Priority 3
    // Latest Waiting Prayer
    // ===========================

    const waitingStone = ebenezers.find(
      (stone) => stone.status === "waiting"
    );

    if (waitingStone) {
      return res.status(200).json(waitingStone);
    }

    // ===========================
    // Nothing Found
    // ===========================

    return res.status(404).json({
      message: "No Ebenezers found.",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};
// ===========================
// GET SINGLE EBENEZER
// ===========================
const getEbenezerById = async (req, res) => {

  try {

    const ebenezer = await Ebenezer.findOne({

      _id: req.params.id,
      user: req.user.id,
      archived: false,

    });

    if (!ebenezer) {

      return res.status(404).json({
        message: "Ebenezer not found.",
      });

    }

    res.status(200).json(ebenezer);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


module.exports = {
  createEbenezer,
  getEbenezers,
  updateEbenezer,
  archiveEbenezer,
   getTodayEbenezers,
   getEbenezerById,
};