import { useParams, useLocation } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import StudentNavbar from "../components/StudentNavbar";
import { useNavigate } from "react-router-dom";

function LearnCourse() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(
    location.state?.lessonIndex || 0,
  );
  const [currentVideo, setCurrentVideo] = useState("");
  const [completedLessons, setCompletedLessons] = useState([]);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(null);
  const [courseCompleted, setCourseCompleted] = useState(false); // ✅ NEW
  const [earnedBadge, setEarnedBadge] = useState(null); // ✅ NEW

  const token = localStorage.getItem("token");

  // ✅ Fetch course
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/courses/${id}`)
      .then((res) => setCourse(res.data));
  }, [id]);

  // ✅ Flatten lessons
  const allLessons = useMemo(() => {
    return course?.modules?.flatMap((m) => m.lessons) || [];
  }, [course]);

  // ✅ Load saved progress on mount
  useEffect(() => {
    if (!course) return;
    axios
      .get(`http://localhost:5000/api/progress/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (res.data.completedLessons?.length) {
          setCompletedLessons(res.data.completedLessons);
        }
        if (res.data.completed) setCourseCompleted(true); // ✅ restore completion
      })
      .catch(() => {});
  }, [course, id, token]);

  // ✅ Load video
  useEffect(() => {
    if (allLessons[currentIndex]) {
      setCurrentVideo(allLessons[currentIndex].videoUrl);
    }
  }, [allLessons, currentIndex]);

  // ✅ Play lesson
  const playLesson = (index) => {
    setCurrentIndex(index);
    setCurrentVideo(allLessons[index].videoUrl);
    setShowQuiz(false);
    setScore(null);
    setQuizAnswers({});
    setEarnedBadge(null);
  };

  // ✅ Next lesson
  const handleNextLesson = () => {
    if (currentIndex < allLessons.length - 1) {
      playLesson(currentIndex + 1);
    }
  };

  // ✅ Mark complete
  const handleLessonComplete = async () => {
    if (!completedLessons.includes(currentIndex)) {
      const updated = [...completedLessons, currentIndex];
      setCompletedLessons(updated);

      const res = await axios.post(
        "http://localhost:5000/api/progress/save",
        {
          courseId: id,
          lessonIndex: currentIndex,
          totalLessons: allLessons.length,
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      // ✅ Show course completion banner
      if (res.data.completed) {
        setCourseCompleted(true);
        return;
      }
    }

    if (allLessons[currentIndex]?.quiz?.length > 0) {
      setShowQuiz(true);
      setScore(null);
      setQuizAnswers({});
      setEarnedBadge(null);
    } else {
      handleNextLesson();
    }
  };

  // ✅ Calculate score + award badge
  const calculateScore = async () => {
    let correct = 0;
    const quiz = allLessons[currentIndex].quiz;

    const tempAnswers = [];

    quiz.forEach((q, i) => {
      const selected = quizAnswers[i];
      const isCorrect = selected === q.answer;

      if (isCorrect) correct++;

      tempAnswers.push({
        question: q.question,
        selected: selected,
        correct: q.answer,
        options: q.options,
      });
    });

    setAnswers(tempAnswers);
    setScore(`${correct} / ${quiz.length}`);
  };

  // ✅ Progress %
  const progress = (completedLessons.length / allLessons.length) * 100 || 0;

  if (!course)
    return (
      <div className="flex justify-center items-center h-screen text-lg">
        Loading...
      </div>
    );

  const currentLesson = allLessons[currentIndex];
  const hasQuiz = currentLesson?.quiz?.length > 0;

  // ✅ COURSE COMPLETION SCREEN
  if (courseCompleted) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <StudentNavbar />
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
          <div className="bg-white rounded-3xl shadow-xl p-12 max-w-lg w-full">
            <div className="text-7xl mb-6">🎓</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-3">
              Course Completed!
            </h1>
            <p className="text-gray-500 mb-2 text-lg">
              You've completed{" "}
              <span className="font-semibold text-purple-600">
                {course.title}
              </span>
            </p>
            <p className="text-gray-400 text-sm mb-8">
              {allLessons.length} lessons · All quizzes done
            </p>

            {/* Progress full bar */}
            <div className="w-full bg-gray-100 h-3 rounded-full mb-8">
              <div className="bg-linear-to-r from-purple-500 to-indigo-500 h-3 rounded-full w-full" />
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => navigate("/student-dashboard")}
                className="w-full py-3 rounded-xl bg-linear-to-r from-purple-600 to-indigo-600 text-white font-semibold hover:opacity-90 transition-all"
              >
                Back to Dashboard 🏠
              </button>
              <button
                onClick={() => navigate("/courses")}
                className="w-full py-3 rounded-xl border-2 border-purple-200 text-purple-600 font-semibold hover:bg-purple-50 transition-all"
              >
                Explore More Courses 📚
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <StudentNavbar />

      <div className="max-w-7xl mx-auto px-6 py-6 grid md:grid-cols-4 gap-6">
        {/* 🎬 LEFT SIDE */}
        <div className="md:col-span-3">
          {/* VIDEO */}
          {!showQuiz && (
            <div className="bg-black h-80 rounded flex items-center justify-center text-white">
              {currentVideo ? (
                <iframe
                  width="100%"
                  height="100%"
                  src={
                    currentVideo.includes("watch?v=")
                      ? currentVideo.replace("watch?v=", "embed/")
                      : currentVideo.includes("youtu.be/")
                        ? currentVideo.replace(
                            "youtu.be/",
                            "youtube.com/embed/",
                          )
                        : currentVideo
                  }
                  allowFullScreen
                />
              ) : (
                <p>No video available</p>
              )}
            </div>
          )}

          {/* TITLE + BUTTONS */}
          {!showQuiz && (
            <div className="flex justify-between items-center mt-4">
              <h2 className="text-xl font-semibold">{currentLesson?.title}</h2>
              <div className="flex gap-2">
                <button
                  onClick={handleLessonComplete}
                  className="bg-purple-600 text-white px-4 py-2 rounded"
                >
                  {hasQuiz ? "Mark Complete & Take Quiz" : "Mark Complete"}
                </button>
                {(!hasQuiz || completedLessons.includes(currentIndex)) && (
                  <button
                    onClick={handleNextLesson}
                    className="bg-gray-800 text-white px-4 py-2 rounded"
                  >
                    Next Lesson ▶
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 📊 PROGRESS BAR */}
          <div className="bg-white p-4 rounded-lg mt-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Course Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded">
              <div
                className="bg-purple-500 h-2 rounded"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm text-gray-500 mt-2">
              {completedLessons.length}/{allLessons.length} lessons
            </p>
          </div>

          {/* 🧠 QUIZ */}
          {showQuiz && (
            <div className="bg-white p-5 mt-5 rounded shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">
                  📝 Quiz — {currentLesson?.title}
                </h3>
                <span className="text-sm text-gray-400">
                  {currentLesson.quiz.length} question
                  {currentLesson.quiz.length > 1 ? "s" : ""}
                </span>
              </div>

              {currentLesson.quiz.map((q, i) => (
                <div key={i} className="mb-5">
                  <p className="font-medium mb-2">
                    {i + 1}. {q.question}
                  </p>
                  <div className="space-y-1">
                    {q.options.map((opt, idx) => (
                      <label
                        key={idx}
                        className={`flex items-center gap-2 p-2 rounded cursor-pointer border transition-all ${
                          quizAnswers[i] === opt
                            ? "border-purple-500 bg-purple-50"
                            : "border-gray-200 hover:bg-gray-50"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`q-${i}`}
                          className="accent-purple-600"
                          onChange={() =>
                            setQuizAnswers({ ...quizAnswers, [i]: opt })
                          }
                        />
                        <span className="text-sm">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              {!score && (
                <button
                  onClick={calculateScore}
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  Submit Quiz
                </button>
              )}

              {score && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="font-semibold text-green-700 text-lg">
                    ✅ Score: {score}
                  </p>
                  {/* ✅ Badge notification */}
                  {earnedBadge && (
                    <div className="mt-2 flex items-center gap-2 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                      <span className="text-2xl">🏅</span>
                      <div>
                        <p className="font-semibold text-yellow-700 text-sm">
                          Badge Earned!
                        </p>
                        <p className="text-yellow-600 text-xs">{earnedBadge}</p>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() =>
                      navigate("/quiz-solutions", { state: { answers } })
                    }
                    className="mt-3 mr-2 border border-purple-600 text-purple-600 px-5 py-2 rounded hover:bg-purple-50"
                  >
                    View Solutions 📖
                  </button>
                  <button
                    onClick={() => {
                      setShowQuiz(false);
                      handleNextLesson();
                    }}
                    className="mt-3 bg-purple-600 text-white px-5 py-2 rounded hover:bg-purple-700"
                  >
                    Continue to Next Lesson ▶
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 📚 RIGHT SIDEBAR */}
        <div className="bg-white p-4 rounded shadow h-96 overflow-y-auto">
          <h3 className="font-semibold mb-3">{course.title}</h3>
          {course.modules.map((module, mIndex) => (
            <div key={mIndex} className="mb-3">
              <p className="text-xs text-gray-500 mb-2">{module.title}</p>
              {module.lessons.map((lesson, lIndex) => {
                const flatIndex =
                  course.modules
                    .slice(0, mIndex)
                    .reduce((acc, m) => acc + m.lessons.length, 0) + lIndex;
                return (
                  <div
                    key={lIndex}
                    onClick={() => playLesson(flatIndex)}
                    className={`p-2 rounded cursor-pointer mb-1 ${
                      currentIndex === flatIndex
                        ? "bg-purple-100 text-purple-700"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    {completedLessons.includes(flatIndex) ? "✅" : "▶"}{" "}
                    {lesson.title}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LearnCourse;
