import { useEffect, useState } from "react";
import axios from "axios";
import InstructorNavbar from "../components/InstructorNavbar";
import { useNavigate } from "react-router-dom";

const InstructorDashboard = () => {
  const [data, setData] = useState({
    courses: [],
    totalCourses: 0,
    totalStudents: 0,
    totalLessons: 0, // ✅ NEW
  });

  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/dashboard/instructor",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          },
        );

        setData(res.data);
      } catch (err) {
        console.error("Dashboard error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg font-semibold">
        Loading...
      </div>
    );
  }

  const handleDelete = async (courseId) => {
    if (!confirm("Are you sure?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/courses/${courseId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      // remove from UI
      setData((prev) => ({
        ...prev,
        courses: prev.courses.filter((c) => c._id !== courseId),
        totalCourses: prev.totalCourses - 1,
      }));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <InstructorNavbar />

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Instructor Dashboard</h1>
            <p className="text-gray-500">
              Manage your courses and track student progress
            </p>
          </div>
        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Total Courses */}
          <div className="bg-white p-5 rounded-xl shadow flex items-center gap-4">
            <div className="bg-purple-500 text-white p-3 rounded-lg">📘</div>
            <div>
              <h2 className="text-xl font-bold">{data.totalCourses}</h2>
              <p className="text-gray-500">Total Courses</p>
            </div>
          </div>

          {/* Total Students */}
          <div className="bg-white p-5 rounded-xl shadow flex items-center gap-4">
            <div className="bg-green-500 text-white p-3 rounded-lg">👥</div>
            <div>
              <h2 className="text-xl font-bold">{data.totalStudents}</h2>
              <p className="text-gray-500">Total Students</p>
            </div>
          </div>

          {/* Total Lessons */}
          <div className="bg-white p-5 rounded-xl shadow flex items-center gap-4">
            <div className="bg-indigo-500 text-white p-3 rounded-lg">📚</div>
            <div>
              <h2 className="text-xl font-bold">{data.totalLessons || 0}</h2>
              <p className="text-gray-500">Total Lessons</p>
            </div>
          </div>
        </div>

        {/* COURSES LIST */}
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Your Courses</h2>

            <button
              onClick={() => navigate("/upload-course")}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm"
            >
              + Create Course
            </button>
          </div>

          {data.courses.length === 0 ? (
            <p className="text-gray-500">No courses created yet</p>
          ) : (
            <div className="space-y-4">
              {data.courses.map((course) => (
                <div
                  key={course._id}
                  className="border p-4 rounded-lg hover:shadow transition flex justify-between items-center"
                >
                  <div>
                    <h3 className="font-semibold text-lg">{course.title}</h3>

                    <p className="text-sm text-gray-500 mb-1">
                      {course.description}
                    </p>

                    {/* Extra Info */}
                    <div className="flex items-center gap-6 text-gray-500 text-sm mb-2">
                      <span className="flex items-center gap-1">
                        👥 {course.studentCount || 0}
                      </span>

                      <span className="flex items-center gap-1">
                        📚 {course.lessonCount || 0}
                      </span>

                      <span className="flex items-center gap-1">
                        ⏱ {course.duration || "4h"}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => navigate(`/course-builder/${course._id}`)}
                      className="text-gray-500 hover:text-black"
                    >
                      ✏️
                    </button>

                    <button
                      onClick={() => handleDelete(course._id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      🗑
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
