const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  saveContinueReading,
  getContinueReading,
} = require("../controllers/continueReadingController");

router.post(
  "/",
  authMiddleware,
  saveContinueReading
);

router.get(
  "/",
  authMiddleware,
  getContinueReading
);

module.exports = router;