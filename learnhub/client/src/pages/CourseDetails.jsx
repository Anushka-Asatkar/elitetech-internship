import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import StudentNavbar from "../components/StudentNavbar";
import toast from "react-hot-toast";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [enrolled, setEnrolled] = useState(false);

  // ✅ Fetch course
  useEffect(() => {
    axios.get(`http://localhost:5000/api/courses/${id}`)
      .then(res => setCourse(res.data));
  }, [id]);

  // ✅ Check enroll
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios.get(`http://localhost:5000/api/courses/enrolled/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setEnrolled(res.data.enrolled));
  }, [id]);

  const [progress, setProgress] = useState(0);

useEffect(() => {
  const token = localStorage.getItem("token");
  if (!token) return;

  axios
    .get(`http://localhost:5000/api/progress/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => {
      const completed = res.data.completedLessons?.length || 0;
      const total = course?.modules?.reduce(
        (acc, m) => acc + m.lessons.length,
        0
      );

      if (total > 0) {
        setProgress((completed / total) * 100);
      }
    });
}, [id, course]);

  // ✅ Enroll
  const handleEnroll = async () => {
  const token = localStorage.getItem("token");

  if (!token) {
    toast.error("You are not logged in. Please login first.");

    setTimeout(() => {
      navigate("/login");
    }, 1500);

    return;
  }

  try {
    await axios.post(
      "http://localhost:5000/api/courses/enroll",
      { courseId: id },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    toast.success("Enrolled successfully ✅");
    setEnrolled(true);

  } catch (err) {
    toast.error("Something went wrong ❌");
  }
};

  if (!course) return <div>Loading...</div>;

  const totalLessons =
    course.modules?.reduce((acc, m) => acc + m.lessons.length, 0) || 0;

  return (
    <div className="bg-gray-50 min-h-screen">
      <StudentNavbar />

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* HEADER */}
        <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
        <p className="text-gray-500 mb-3">{course.description}</p>

        <div className="flex gap-6 text-gray-500 text-sm mb-6">
          <span>👥 {course.studentsEnrolled?.length || 0} students</span>
          <span>📚 {totalLessons} lessons</span>
          <span>⏱ {course.duration || 0} hours</span>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {/* LEFT SIDE */}
          <div className="md:col-span-2">

            {/* PROGRESS */}
            {enrolled && (
              <div className="bg-white p-4 rounded-lg mb-6">
                <div className="flex justify-between mb-1">
                  <span>Your Progress</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded">
                  <div
  className="bg-purple-500 h-2"
  style={{ width: `${progress}%` }}
></div>
                </div>
              </div>
            )}

            {/* COURSE CONTENT */}
            <h2 className="text-xl font-semibold mb-3">
              Course Content
            </h2>

            {course.modules.map((module, mIndex) => (
              <div key={mIndex} className="bg-white rounded-lg mb-3 border">

                <div className="p-4 flex justify-between items-center">
                  <h3 className="font-semibold">
                    {module.title}
                  </h3>
                  <span className="text-sm text-gray-500">
                    {module.lessons.length} lessons
                  </span>
                </div>

                {module.lessons.map((lesson, lIndex) => (
                  <div
                    key={lIndex}
                    onClick={() => {
                      if (!enrolled) return;

                      navigate(`/learn/${id}`, {
                        state: { lessonIndex: lIndex }
                      });
                    }}
                    className={`flex justify-between px-4 py-3 border-t ${
                      enrolled
                        ? "cursor-pointer hover:bg-gray-100"
                        : "opacity-60"
                    }`}
                  >
                    <span>▶ {lesson.title}</span>

                    {enrolled ? (
                      <span className="text-purple-600">
                        Watch
                      </span>
                    ) : (
                      <span className="text-red-500">
                        🔒 Locked
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* RIGHT SIDE */}
          <div className="bg-white p-5 rounded-xl shadow h-fit">

            <h2 className="text-2xl font-bold mb-2">
              Free
            </h2>

            {!enrolled ? (
              <button
                onClick={handleEnroll}
                className="w-full bg-purple-600 text-white py-2 rounded mb-4"
              >
                Enroll Now
              </button>
            ) : (
              <>
                <div className="bg-green-100 text-green-700 p-2 rounded mb-3">
                  You are enrolled ✅
                </div>

                <button
                  onClick={() => navigate(`/learn/${id}`)}
                  className="w-full bg-purple-600 text-white py-2 rounded mb-4"
                >
                  Continue Learning ▶
                </button>
              </>
            )}

            <div className="text-sm text-gray-500 space-y-2">
              <p>📚 {totalLessons} lessons</p>
              <p>⏱ {course.duration || 0} hours</p>
              <p>👥 {course.studentsEnrolled?.length || 0} students</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default CourseDetails;