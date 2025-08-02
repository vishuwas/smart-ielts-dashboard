const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authMiddleware");

const lessons = [
  { id: 1, title: "IELTS Writing Lesson 1" },
  { id: 2, title: "IELTS Speaking Lesson 1" },
];

router.get("/", authenticate, (req, res) => {
  res.json(lessons);
});

module.exports = router;
