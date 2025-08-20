// routes/cards.js
const express = require("express");
const Card = require("../models/Card");
const router = express.Router();

// GET all cards for a user
router.get("/", async (req, res) => {
  const userId = req.query.user;
  if (!userId) return res.status(400).json({ error: "User ID required" });

  try {
    const cards = await Card.find({ user: userId });
    res.json(cards);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch cards" });
  }
});


// CREATE card for a user
router.post("/", async (req, res) => {
  const { title, description, deadline, bar, user } = req.body;
  if (!title || !user) return res.status(400).json({ error: "Title and user required" });

  try {
    const newCard = new Card({ title, description, deadline, bar: bar || "todo", user });
    await newCard.save();
    res.status(201).json(newCard);
  } catch (err) {
    res.status(500).json({ error: "Failed to create card" });
  }
});
// UPDATE card bar or other fields
router.put("/:id", async (req, res) => {
  try {
    const { bar, title, description, deadline } = req.body;
    const updatedCard = await Card.findByIdAndUpdate(
      req.params.id,
      { bar, title, description, deadline },
      { new: true }
    );
    if (!updatedCard) return res.status(404).json({ error: "Card not found" });
    res.json(updatedCard);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update card" });
  }
});

module.exports = router;
