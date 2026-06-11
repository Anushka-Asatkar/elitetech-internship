import express from "express";
import {
  createCourse,
  getCourses,
  enrollCourse,
  addModules,
  checkEnrollment,
  deleteCourse,
  getCourseById,
} from "../controllers/courseController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ MUST BE FIRST
router.post("/enroll", protect, enrollCourse);

// other routes
router.get("/enrolled/:courseId", protect, checkEnrollment);
router.put("/modules/:courseId", protect, addModules);

router.get("/", getCourses);
router.post("/", protect, createCourse);

// ❗ MUST BE LAST
router.get("/:courseId", getCourseById);
router.delete("/:courseId", protect, deleteCourse);

export default router;