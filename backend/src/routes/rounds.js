const express = require("express");
const router = express.Router();
const Round = require("../models/round");

// GET all rounds
router.get("/", async (req, res) => {
  try {
    const rounds = await Round.find().populate("questions quizId");
    res.json(rounds);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// GET single round by ID
router.get("/:id", async (req, res) => {
  try {
    const round = await Round.findById(req.params.id).populate(
      "questions quizId"
    );
    if (!round) return res.status(404).json({ error: "Round not found" });
    res.json(round);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// POST a new round
router.post("/", async (req, res) => {
  try {
    const { name, category, timeLimitType, timeLimitValue, adminId } = req.body;

    if (!name || !category || !timeLimitType || !timeLimitValue || !adminId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newRound = new Round(req.body);
    const savedRound = await newRound.save();
    res.json(savedRound);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// PUT / Update a round
router.put("/:id", async (req, res) => {
  try {
    const updatedRound = await Round.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );
    if (!updatedRound)
      return res.status(404).json({ error: "Round not found" });
    res.json(updatedRound);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE a round
router.delete("/:id", async (req, res) => {
  try {
    const deletedRound = await Round.findByIdAndDelete(req.params.id);
    if (!deletedRound)
      return res.status(404).json({ error: "Round not found" });
    res.json({ message: "Round deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
