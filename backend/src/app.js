const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const favoriteRoutes = require("./routes/favoriteRoutes");
const bibleRoutes = require("./routes/bibleRoutes");
const highlightRoutes = require("./routes/highlightRoutes");
const continueReadingRoutes = require("./routes/continueReadingRoutes");
const ebenezerRoutes = require("./routes/ebenezerRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/bible", bibleRoutes);
app.use("/api/highlights", highlightRoutes);
app.use(
  "/api/continue-reading",
  continueReadingRoutes
);
app.use("/api/ebenezers", ebenezerRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to Scriptura API");
});

module.exports = app;