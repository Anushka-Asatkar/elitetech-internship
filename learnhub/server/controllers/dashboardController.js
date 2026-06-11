import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import User from "../models/User.js";
import Badge from "../models/Badge.js"; 
import Result      from "../models/Result.js";

/* =========================================================
   🎓 STUDENT DASHBOARD
========================================================= */
export const getStudentDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    const enrollments = await Enrollment.find({
      user: req.user._id,
    }).populate("course");

    const enrolledCourses = enrollments
      .map((e) => e.course)
      .filter((course) => course !== null);

    const completedCourses =
      user.progress?.filter((p) => p.completed).length || 0;

    // ✅ FIX — query Badge collection instead of user.badges (which doesn't exist on schema)
    const badges = await Badge.find({ user: req.user._id }).sort({ date: -1 });

     // ✅ ADD — total daily quizzes solved
    const totalQuizzesSolved = await Result.countDocuments({ user: req.user._id });

    res.json({
      enrolledCourses,
      completed: completedCourses,
      badges,
      totalQuizzesSolved, // ✅ NEW
      user,
    });

  } catch (err) {
    console.error("Dashboard Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};




/* =========================================================
   👨‍🏫 INSTRUCTOR DASHBOARD
========================================================= */
export const getInstructorDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    const courses = await Course.find({ instructor: userId });

    let totalStudents = 0;
    let totalLessons = 0;

    const updatedCourses = await Promise.all(
      courses.map(async (course) => {
        const studentCount = await Enrollment.countDocuments({ course: course._id });
        totalStudents += studentCount;

        let lessonCount = 0;
        if (course.modules && course.modules.length > 0) {
          course.modules.forEach((module) => {
            lessonCount += module.lessons.length;
          });
        }
        totalLessons += lessonCount;

        return { ...course.toObject(), studentCount, lessonCount };
      })
    );

    res.json({
      courses: updatedCourses,
      totalCourses: courses.length,
      totalStudents,
      totalLessons,
    });

  } catch (err) {
    console.error("Instructor Dashboard Error:", err);
    res.status(500).json({ message: err.message });
  }
};