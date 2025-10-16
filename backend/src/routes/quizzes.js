const express = require("express");
const router = express.Router();
const Quiz = require("../models/quiz");

// GET all quizzes or filter by creator
router.get("/", async (req, res) => {
  try {
    const { creator } = req.query;
    let filter = {};
    if (creator) {
      filter.adminId = creator; // filter quizzes by quiz master
    }

    const quizzes = await Quiz.find(filter)
      .populate("rounds")
      .populate("teams");
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single quiz by ID
router.get("/:id", async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)
      .populate("rounds")
      .populate("teams");
    if (!quiz) return res.status(404).json({ error: "Quiz not found" });
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST a new quiz
router.post("/", async (req, res) => {
  try {
    const newQuiz = new Quiz(req.body);
    const savedQuiz = await newQuiz.save();
    res.json(savedQuiz);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT / Update a quiz
router.put("/:id", async (req, res) => {
  try {
    const updatedQuiz = await Quiz.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updatedQuiz) return res.status(404).json({ error: "Quiz not found" });
    res.json(updatedQuiz);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE a quiz
router.delete("/:id", async (req, res) => {
  try {
    const deletedQuiz = await Quiz.findByIdAndDelete(req.params.id);
    if (!deletedQuiz) return res.status(404).json({ error: "Quiz not found" });
    res.json({ message: "Quiz deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
