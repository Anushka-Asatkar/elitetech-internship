import axios from "axios";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import InstructorNavbar from "../components/InstructorNavbar";

const CourseBuilder = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [modules, setModules] = useState([]);
  const [moduleTitle, setModuleTitle] = useState("");
  const [courseTitle, setCourseTitle] = useState("");


  const [lessonData, setLessonData] = useState({
    title: "",
    videoUrl: "",
  });

  const [quizData, setQuizData] = useState({
    question: "",
    options: ["", "", "", ""],
    answer: "",
  });

  const [viewQuizModule, setViewQuizModule] = useState(null);

  const [activeQuiz, setActiveQuiz] = useState(null);

  const [activeModule, setActiveModule] = useState(null); // ⭐ NEW (for UI toggle)

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/courses/${courseId}`,
        );

        if (res.data.modules) {
          setModules(res.data.modules);
          setCourseTitle(res.data.title); 
        }
      } catch (err) {
        console.error(err);
      }
    };

    if (courseId) fetchCourse();
  }, [courseId]);

  const saveCourse = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/courses/modules/${courseId}`,
        { modules },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      alert("Course content saved ✅");
      navigate("/instructor-dashboard");
    } catch (err) {
      console.error(err);
      alert("Error saving course");
    }
  };

  // ✅ ADD MODULE
  const addModule = () => {
    if (!moduleTitle) return;

    setModules([...modules, { title: moduleTitle, lessons: [] }]);
    setModuleTitle("");
  };

  // ✅ ADD LESSON (FIXED)
  const addLesson = (index) => {
    if (!lessonData.title || !lessonData.videoUrl) return;

    const updatedModules = [...modules];

    if (!updatedModules[index].lessons) {
      updatedModules[index].lessons = [];
    }

    updatedModules[index].lessons = [
      ...updatedModules[index].lessons,
      { ...lessonData },
    ];

    setModules(updatedModules);

    setLessonData({ title: "", videoUrl: "" });
  };

  // ✅ ADD QUIZ
  const addQuiz = (moduleIndex, lessonIndex) => {
    if (
      !quizData.question ||
      quizData.options.some((opt) => !opt) ||
      !quizData.answer
    )
      return;

    const updatedModules = [...modules];

    if (!updatedModules[moduleIndex].lessons[lessonIndex].quiz) {
      updatedModules[moduleIndex].lessons[lessonIndex].quiz = [];
    }

    updatedModules[moduleIndex].lessons[lessonIndex].quiz.push({
      ...quizData,
    });

    setModules(updatedModules);

    setQuizData({
      question: "",
      options: ["", "", "", ""],
      answer: "",
    });
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <InstructorNavbar />

      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* BACK */}
        <button
          onClick={() => navigate("/instructor-dashboard")}
          className="text-gray-500 mb-4 hover:text-black"
        >
          ← Dashboard
        </button>

        {/* TITLE */}
        <h1 className="text-3xl font-bold mb-2">
  {courseTitle || "Loading..."}
</h1>
        <p className="text-gray-500 mb-6">Manage modules and lessons</p>

        {/* ADD MODULE */}
        <div className="bg-white p-6 rounded-2xl shadow mb-6 flex gap-3 items-center">
          <input
            value={moduleTitle}
            onChange={(e) => setModuleTitle(e.target.value)}
            placeholder="Module title e.g. Introduction to React"
            className="flex-1 border p-3 rounded-xl"
          />

          <button
            onClick={addModule}
            className="bg-purple-500 hover:bg-purple-600 text-white px-5 py-2 rounded-xl"
          >
            + Add Module
          </button>
        </div>

        {/* MODULE LIST */}
        {modules.map((mod, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow mb-5">
            {/* MODULE TITLE */}
            <h2 className="font-semibold text-lg mb-3">📘 {mod.title}</h2>

            {/* LESSON LIST */}
            {mod.lessons.map((lesson, lessonIndex) => (
              <div key={lessonIndex} className="bg-gray-50 p-3 rounded-lg mb-2">
                <div className="flex justify-between items-center">
                  <span>▶ {lesson.title}</span>

                  <button
                    onClick={() =>
                      setActiveQuiz(
                        activeQuiz === `${index}-${lessonIndex}`
                          ? null
                          : `${index}-${lessonIndex}`,
                      )
                    }
                    className="text-sm border px-3 py-1 rounded"
                  >
                    Create Quiz
                  </button>
                </div>

                {/* QUIZ FORM */}
                {activeQuiz === `${index}-${lessonIndex}` && (
                  <div className="mt-3 bg-white p-4 rounded-lg space-y-2">
                    <input
                      placeholder="Question"
                      value={quizData.question}
                      onChange={(e) =>
                        setQuizData({ ...quizData, question: e.target.value })
                      }
                      className="w-full border p-2 rounded"
                    />

                    {quizData.options.map((opt, i) => (
                      <input
                        key={i}
                        placeholder={`Option ${i + 1}`}
                        value={opt}
                        onChange={(e) => {
                          const newOptions = [...quizData.options];
                          newOptions[i] = e.target.value;
                          setQuizData({ ...quizData, options: newOptions });
                        }}
                        className="w-full border p-2 rounded"
                      />
                    ))}

                    <input
                      placeholder="Correct Answer"
                      value={quizData.answer}
                      onChange={(e) =>
                        setQuizData({ ...quizData, answer: e.target.value })
                      }
                      className="w-full border p-2 rounded"
                    />

                    <button
                      onClick={() => addQuiz(index, lessonIndex)}
                      className="bg-purple-500 text-white px-4 py-2 rounded"
                    >
                      Add Question
                    </button>
                  </div>
                )}
              </div>
            ))}

            {/* BUTTONS */}
            <div className="flex gap-3 mt-3">
              <button
                onClick={() =>
                  setActiveModule(activeModule === index ? null : index)
                }
                className="border px-4 py-1 rounded-lg"
              >
                + Add Lesson
              </button>

              <button
                onClick={() =>
                  setViewQuizModule(viewQuizModule === index ? null : index)
                }
                className="border px-4 py-1 rounded-lg"
              >
                📄 View Quiz
              </button>
            </div>

            {viewQuizModule === index && (
  <div className="mt-4 bg-gray-50 p-4 rounded-xl">
    <h3 className="font-semibold mb-3">Quiz Questions</h3>

    {mod.lessons.map((lesson, lessonIndex) => (
      <div key={lessonIndex} className="mb-4">
        <p className="font-medium">
          📘 {lesson.title}
        </p>

        {lesson.quiz && lesson.quiz.length > 0 ? (
          lesson.quiz.map((q, i) => (
            <div
              key={i}
              className="bg-white p-3 rounded-lg mt-2"
            >
              <p className="font-medium">
                Q{i + 1}. {q.question}
              </p>

              <ul className="ml-4 mt-1">
                {q.options.map((opt, idx) => (
                  <li key={idx}>
                    • {opt}
                  </li>
                ))}
              </ul>

              <p className="text-green-600 text-sm mt-1">
                Answer: {q.answer}
              </p>
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-sm">
            No quiz created
          </p>
        )}
      </div>
    ))}
  </div>
)}

            {/* LESSON FORM (TOGGLE LIKE IMAGE) */}
            {activeModule === index && (
              <div className="mt-4 space-y-3 bg-gray-50 p-4 rounded-xl">
                <input
                  placeholder="Lesson title"
                  value={lessonData.title}
                  onChange={(e) =>
                    setLessonData({
                      ...lessonData,
                      title: e.target.value,
                    })
                  }
                  className="w-full border p-3 rounded-lg"
                />

                <input
                  placeholder="Video URL (YouTube embed or direct)"
                  value={lessonData.videoUrl}
                  onChange={(e) =>
                    setLessonData({
                      ...lessonData,
                      videoUrl: e.target.value,
                    })
                  }
                  className="w-full border p-3 rounded-lg"
                />

                <button
                  onClick={() => addLesson(index)}
                  className="bg-purple-500 text-white px-4 py-2 rounded-lg"
                >
                  Add Lesson
                </button>
              </div>
            )}
          </div>
        ))}

        {/* SAVE BUTTON */}
        <button
          onClick={saveCourse}
          className="w-full mt-6 bg-linear-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl text-lg"
        >
          Save Course
        </button>
      </div>
    </div>
  );
};

export default CourseBuilder;
