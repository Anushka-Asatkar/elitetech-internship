import express from "express";
import User from "../models/User.js";
import Badge from "../models/Badge.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// SAVE PROGRESS
router.post("/save", protect, async (req, res) => {
  const { courseId, lessonIndex, totalLessons } = req.body;

  const user = await User.findById(req.user._id);

  let progress = user.progress.find(
    (p) => p.courseId.toString() === courseId
  );

  if (!progress) {
    progress = { courseId, completedLessons: [], lastLesson: 0, completed: false };
    user.progress.push(progress);
  }

  if (!progress.completedLessons.includes(lessonIndex)) {
    progress.completedLessons.push(lessonIndex);
  }

  progress.lastLesson = lessonIndex;

  if (progress.completedLessons.length === totalLessons) {
    progress.completed = true;
  }

  await user.save();

  res.json({ message: "Progress saved", completed: progress.completed });
});


// GET PROGRESS — wildcard kept last
router.get("/:courseId", protect, async (req, res) => {
  const user = await User.findById(req.user._id);

  const progress = user.progress.find(
    (p) => p.courseId.toString() === req.params.courseId
  );

  res.json(
    progress || { completedLessons: [], lastLesson: 0, completed: false }
  );
});

export default router;