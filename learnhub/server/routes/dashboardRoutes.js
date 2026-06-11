import express from "express";
import {
  getStudentDashboard,
  getInstructorDashboard,
} from "../controllers/dashboardController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/student", protect, getStudentDashboard);
router.get("/instructor", protect, getInstructorDashboard);

export default router;