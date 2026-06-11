import { useEffect, useState } from "react";
import axios from "axios";
import CourseCard from "../components/CourseCard";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch courses from backend
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/courses");
        setCourses(res.data);
      } catch (err) {
        console.error("Error fetching courses:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return (
    <div className="px-10 md:px-20 py-12 bg-gray-50 min-h-screen">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">
          Featured Courses
        </h2>

        <p className="text-purple-600 cursor-pointer hover:underline">
          View all →
        </p>
      </div>

      {/* LOADING */}
      {loading ? (
        <div className="text-center text-lg font-semibold">
          Loading courses...
        </div>
      ) : courses.length === 0 ? (
        <div className="text-center text-gray-500">
          No courses available 📚
        </div>
      ) : (

        /* COURSES GRID */
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

         {courses.map((course) => (
  <CourseCard key={course._id} course={course} />
))}

        </div>
      )}
    </div>
  );
}

export default Courses;