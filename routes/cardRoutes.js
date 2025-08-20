const express = require("express");
const router = express.Router();
const Card = require("../models/Card");

// Get all cards
router.get("/", async (req, res) => {
  const cards = await Card.find();
  res.json(cards);
});

// Add card
router.post("/", async (req, res) => {
  try {
    const card = new Card(req.body);
    await card.save();
    res.status(201).json(card);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update card (move bar, edit title, etc.)
router.put("/:id", async (req, res) => {
  try {
    const card = await Card.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(card);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete card
router.delete("/:id", async (req, res) => {
  await Card.findByIdAndDelete(req.params.id);
  res.json({ message: "Card deleted" });
});

module.exports = router;
