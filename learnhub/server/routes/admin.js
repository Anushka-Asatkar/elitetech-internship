
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/admin.js";
import User from "../models/User.js";
import Course from "../models/Course.js";           
import Enrollment from "../models/Enrollment.js";   

const router = express.Router();


// 📊 Dashboard stats
router.get("/stats", protect, adminOnly, async (req, res) => {
  try {
    const users        = await User.countDocuments({ role: "student" });
    const instructors  = await User.countDocuments({ role: "instructor" });
    const pending      = await User.countDocuments({ role: "instructor", status: "pending" });
    const enrolledStudents = await Enrollment.countDocuments();  
    const courses      = await Course.countDocuments();          

    res.json({ users, instructors, pending, enrolledStudents, courses });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


// 📈 Chart data — students per course, per instructor, courses per instructor
router.get("/chart-data", protect, adminOnly, async (req, res) => {
  try {
    // ── Students per course ──────────────────────────────────────
    const allCourses = await Course.find().populate("instructor", "name");

    const studentsPerCourse = await Promise.all(
      allCourses.map(async (course) => ({
        name: course.title,
        students: await Enrollment.countDocuments({ course: course._id }),
      }))
    );

    // ── Per-instructor stats ─────────────────────────────────────
    // ✅ Derive instructor IDs FROM courses directly — avoids User status mismatch
    const seen = new Set();
    const uniqueInstructors = [];

    for (const course of allCourses) {
      const id = course.instructor?._id?.toString();
      if (id && !seen.has(id)) {
        seen.add(id);
        uniqueInstructors.push({ id, name: course.instructor?.name || "Unknown" });
      }
    }

    const perInstructor = await Promise.all(
      uniqueInstructors.map(async ({ id, name }) => {
        const instCourses = allCourses.filter(
          (c) => c.instructor?._id?.toString() === id
        );
        const studentCount = await Enrollment.countDocuments({
          course: { $in: instCourses.map((c) => c._id) },
        });
        return {
          name,
          courses: instCourses.length,
          students: studentCount,
        };
      })
    );

    res.json({ studentsPerCourse, perInstructor });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});



// 👤 Get all users (exclude admin)
router.get("/users", protect, adminOnly, async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: "admin" } }).select("-password");
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching users" });
  }
});


// 👨‍🏫 Get all instructors
router.get("/instructors", protect, adminOnly, async (req, res) => {
  try {
    const instructors = await User.find({ role: "instructor" }).select("-password");
    res.json(instructors);
  } catch (err) {
    res.status(500).json({ message: "Error fetching instructors" });
  }
});


// ✅ Approve instructor
router.put("/instructor/:id/approve", protect, adminOnly, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { status: "approved" }, { new: true });
    if (!user) return res.status(404).json({ message: "Instructor not found" });
    res.json({ message: "Instructor approved" });
  } catch (err) {
    res.status(500).json({ message: "Error approving instructor" });
  }
});


// ❌ Reject instructor
router.put("/instructor/:id/reject", protect, adminOnly, async (req, res) => {
  try {
    const { reason } = req.body;
    await User.findByIdAndUpdate(req.params.id, { status: "rejected", rejectionReason: reason });
    res.json({ message: "Instructor rejected" });
  } catch {
    res.status(500).json({ message: "Error rejecting instructor" });
  }
});


// ❌ Delete user
router.delete("/user/:id", protect, adminOnly, async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting user" });
  }
});


// ❌ Delete instructor (only if rejected)
router.delete("/instructor/:id", protect, adminOnly, async (req, res) => {
  try {
    const instructor = await User.findById(req.params.id);
    if (!instructor) return res.status(404).json({ message: "Instructor not found" });
    if (instructor.status !== "rejected")
      return res.status(400).json({ message: "Only rejected instructors can be deleted" });
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Instructor deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting instructor" });
  }
});


export default router;