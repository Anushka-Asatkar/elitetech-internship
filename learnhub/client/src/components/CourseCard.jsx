import { useNavigate } from "react-router-dom";

const CourseCard = ({ course }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-5 flex flex-col justify-between hover:scale-[1.02]">

      {/* CATEGORY */}
      <span className="bg-purple-100 text-purple-600 text-xs px-3 py-1 rounded-full w-fit mb-3">
        {course.category || "Development"}
      </span>

      {/* TITLE */}
      <h2 className="text-lg font-bold mb-2">
        {course.title}
      </h2>

      {/* DESCRIPTION */}
      <p className="text-gray-500 text-sm mb-4">
        {course.description?.slice(0, 60)}...
      </p>

      {/* STATS */}
      <div className="flex items-center justify-between text-gray-500 text-sm mb-4">
        <span>👥 {course.studentCount || 0}</span>
        <span>📚 {course.lessonCount || 0}</span>
        <span>⏱ {course.duration || "4h"}</span>
      </div>

      {/* INSTRUCTOR */}
      <p className="text-sm text-gray-600 mb-4">
        Created by {course.instructor?.name || "Instructor"}
      </p>

      {/* BUTTON */}
      <button
        onClick={() => navigate(`/course/${course._id}`)}
        className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-semibold transition-all"
      >
        View Details →
      </button>

    </div>
  );
};

export default CourseCard;