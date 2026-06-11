import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";

// ✅ Create Course
export const createCourse = async (req, res) => {
  try {
    const userId = req.user._id;

    const { title, description, category, thumbnail, duration } = req.body;

    const course = await Course.create({
      title,
      description,
      category,
      thumbnail,
      duration,
      instructor: userId,
    });

    res.status(201).json(course);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get all courses

export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate("instructor", "name");

    const updatedCourses = await Promise.all(
      courses.map(async (course) => {

        // ✅ STUDENT COUNT
        const studentCount = await Enrollment.countDocuments({
          course: course._id,
        });

        // ✅ LESSON COUNT
        let lessonCount = 0;

        if (course.modules && course.modules.length > 0) {
          course.modules.forEach((module) => {
            lessonCount += module.lessons.length;
          });
        }

        return {
          ...course.toObject(),
          studentCount,
          lessonCount,
        };
      })
    );

    res.json(updatedCourses);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Enroll course
export const enrollCourse = async (req, res) => {
  try {
    const userId = req.user._id;
    const { courseId } = req.body;

    const existing = await Enrollment.findOne({
      user: userId,
      course: courseId,
    });

    if (existing) {
      return res.status(400).json({ message: "Already enrolled" });
    }

    const enrollment = await Enrollment.create({
      user: userId,
      course: courseId,
    });

    res.json({ message: "Enrolled successfully", enrollment });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Check enrollment
export const checkEnrollment = async (req, res) => {
  try {
    const userId = req.user._id;
    const { courseId } = req.params;

    const enrollment = await Enrollment.findOne({
      user: userId,
      course: courseId,
    });

    res.json({ enrolled: !!enrollment });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Add modules
export const addModules = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { modules } = req.body;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    course.modules = modules;
    await course.save();

    res.json({ message: "Modules saved", course });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get enrolled courses
export const getMyCourses = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ user: req.user._id })
      .populate("course");

    res.json(enrollments);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Update progress
export const updateProgress = async (req, res) => {
  try {
    const { courseId, progress } = req.body;

    await Enrollment.findOneAndUpdate(
      { user: req.user._id, course: courseId },
      { progress }
    );

    res.json({ message: "Progress updated" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    await Course.findByIdAndDelete(courseId);

    res.json({ message: "Course deleted successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const { courseId } = req.params;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(course);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};