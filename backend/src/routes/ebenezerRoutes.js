const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");


const {
  createEbenezer,
  getEbenezers,
  updateEbenezer,
  archiveEbenezer,
   getTodayEbenezers,
   getEbenezerById,
} = require("../controllers/ebenezerController");

// ========================
// CREATE
// ========================
router.post(
  "/",
  authMiddleware,
  createEbenezer
);

// ========================
// GET ALL
// ========================
router.get(
  "/",
  authMiddleware,
  getEbenezers
);

// ========================
// UPDATE
// ========================
router.patch(
  "/:id",
  authMiddleware,
  updateEbenezer
);

// ========================
// ARCHIVE
// ========================
router.delete(
  "/:id",
  authMiddleware,
  archiveEbenezer
);
router.get(
  "/today",
  authMiddleware,
  getTodayEbenezers
);
router.get(
  "/:id",
  authMiddleware,
  getEbenezerById
);

module.exports = router;