import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CoursesPage() {
  const navigate = useNavigate();

  const dummyCourses = [
    { id: 1, title: "Complete React Developer Course", category: "Web Development" },
    { id: 2, title: "Modern JavaScript ES6+", category: "Programming" },
    { id: 3, title: "SQL Complete Course in 3 hours", category: "Backend Development" },
  ];

  const [courses, setCourses] = useState(dummyCourses);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/courses")
      .then((res) => {
        if (res.data.length > 0) {
          setCourses(res.data);
        }
      })
      .catch(() => {
        console.log("Using dummy data");
      });
  }, []);

  const categories = [
    "All",
    "Web Development",
    "Backend Development",
    "Programming",
    "Data Science",
    "Design",
    "Mobile",
    "Artificial Intelligence",
  ];

  const filteredCourses = courses.filter((course) => {
    return (
      (selectedCategory === "All" || course.category === selectedCategory) &&
      course.title.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="bg-[#f8f9fc] min-h-screen">

      {/* HEADER */}
      <div className="px-20 py-10 bg-linear-to-r from-purple-100 to-gray-100">
        <h1 className="text-3xl font-bold mb-2">Explore Courses</h1>
        <p className="text-gray-600 mb-6">
          Find expert-led courses to advance your skills
        </p>
        <input
          type="text"
          placeholder="Search courses..."
          className="w-400px px-4 py-3 rounded-lg border shadow-md"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* CATEGORY */}
      <div className="px-20 py-6 flex gap-4 flex-wrap">
        {categories.map((cat, i) => (
          <button
            key={i}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full ${
              selectedCategory === cat
                ? "bg-purple-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* COUNT */}
      <div className="px-20 text-gray-500 mb-4">
        {filteredCourses.length} courses found
      </div>

      {/* GRID */}
      <div className="px-20 pb-20 grid grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div
            key={course._id || course.id}
            onClick={() => navigate(`/course/${course._id || course.id}`)}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden border border-gray-100"
          >
            {/* ✅ FIXED — thumbnail now actually renders */}
            <div className="h-44 bg-linear-to-br from-indigo-100 to-purple-100 relative overflow-hidden">
              {course.thumbnail ? (
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-5xl">🎓</span>
                </div>
              )}
              <span className="absolute top-3 left-3 bg-purple-600 text-white text-xs px-3 py-1 rounded-full">
                {course.category}
              </span>
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-gray-800">{course.title}</h3>
              {course.description && (
                <p className="text-gray-400 text-sm mt-1 line-clamp-2">
                  {course.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default CoursesPage;