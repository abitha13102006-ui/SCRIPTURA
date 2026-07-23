const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addHighlight,
  getHighlights,
  deleteHighlight,
} = require("../controllers/highlightController");

router.post(
  "/",
  authMiddleware,
  addHighlight
);

router.get(
  "/",
  authMiddleware,
  getHighlights
);

router.delete(
  "/:id",
  authMiddleware,
  deleteHighlight
);

module.exports = router;