const express = require("express");
const router = express.Router();
const Favorite = require("../models/Favorite");

// Save favorite
router.post("/", async (req, res) => {
  try {
    const { userId, title, recipe } = req.body;

    if (!userId) return res.status(400).json({ error: "User ID missing" });
    if (!title || !recipe)
      return res.status(400).json({ error: "Recipe data missing" });

    const fav = new Favorite({ userId, title, recipe });
    await fav.save();

    res.status(200).json({ message: "Favorite saved!" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to save favorite" });
  }
});

// Get favorites for user
router.get("/:userId", async (req, res) => {
  try {
    if (!req.params.userId)
      return res.status(400).json({ error: "User ID missing" });

    const favorites = await Favorite.find({ userId: req.params.userId });
    res.json(favorites);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch favorites" });
  }
});

module.exports = router;
