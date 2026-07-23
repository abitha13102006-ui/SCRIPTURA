const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
  addFavorite,
    getFavorites,
      deleteFavorite,
} = require("../controllers/favoriteController");

router.post(
  "/",
  authMiddleware,
  addFavorite
);
router.get(
  "/",
  authMiddleware,
  getFavorites
);
router.delete(
  "/:id",
  authMiddleware,
  deleteFavorite
);

module.exports = router;