import express from "express";
import { getDailyQuiz } from "../controllers/quizController.js";
import { submitQuiz } from "../controllers/quizController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/daily", protect, getDailyQuiz);
router.post("/submit", protect, submitQuiz);


export default router;