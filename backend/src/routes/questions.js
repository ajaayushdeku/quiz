const express = require("express");
const router = express.Router();
const Question = require("../models/question");

// GET all questions
router.get("/", async (req, res) => {
  try {
    const questions = await Question.find()
      .populate("round")
      .populate("adminId", "name email");
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET a single question by ID
router.get("/:id", async (req, res) => {
  try {
    const question = await Question.findById(req.params.id)
      .populate("round")
      .populate("adminId", "name email");
    if (!question) return res.status(404).json({ error: "Question not found" });
    res.json(question);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST a new question
router.post("/", async (req, res) => {
  try {
    const newQuestion = new Question(req.body);
    const savedQuestion = await newQuestion.save();
    res.json(savedQuestion);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT / Update a question
router.put("/:id", async (req, res) => {
  try {
    const updatedQuestion = await Question.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedQuestion)
      return res.status(404).json({ error: "Question not found" });
    res.json(updatedQuestion);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE a question
router.delete("/:id", async (req, res) => {
  try {
    const deletedQuestion = await Question.findByIdAndDelete(req.params.id);
    if (!deletedQuestion)
      return res.status(404).json({ error: "Question not found" });
    res.json({ message: "Question deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
