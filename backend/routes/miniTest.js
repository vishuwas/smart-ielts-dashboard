const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authMiddleware");

const miniTest = [
  {
    id: 1,
    question: "What is the full form of IELTS?",
    options: [
      "International English Learning Test",
      "International English Language Testing System",
      "Internal English Learning Tool",
    ],
    answer: "International English Language Testing System",
  },
  {
    id: 2,
    question: "How many sections are there in IELTS?",
    options: ["2", "4", "6"],
    answer: "4",
  },
  {
    id: 3,
    question: "Which section tests listening skills?",
    options: ["Writing", "Listening", "Speaking"],
    answer: "Listening",
  },
];

// GET test without answers
router.get("/", authenticate, (req, res) => {
  const questions = miniTest.map(({ answer, ...q }) => q);
  res.json(questions);
});

// POST submit and score
router.post("/submit", authenticate, (req, res) => {
  const userAnswers = req.body.answers;
  let score = 0;

  miniTest.forEach((q) => {
    if (userAnswers[q.id] === q.answer) {
      score++;
    }
  });

  res.json({
    message: "Test submitted successfully!",
    score,
    total: miniTest.length,
  });
});

module.exports = router;
