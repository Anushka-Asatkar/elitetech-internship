import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import StudentNavbar from "../components/StudentNavbar";
import { useNavigate } from "react-router-dom";

const QuizPage = () => {
  const navigate = useNavigate();
  const [questions, setQuestions]         = useState([]);
  const [current, setCurrent]             = useState(0);
  const [selected, setSelected]           = useState("");
  const [score, setScore]                 = useState(0);
  const [showResult, setShowResult]       = useState(false);
  const [time, setTime]                   = useState(60);
  const [earnedBadge, setEarnedBadge]     = useState(null);
  const [alreadyDone, setAlreadyDone]     = useState(false); // ✅ FIX 1
  const [loading, setLoading]             = useState(true);
  const [error, setError]                 = useState(null);
  const [answers, setAnswers] = useState([]);

  // ✅ FETCH QUIZ
  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/quiz/daily", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        // ✅ FIX 1: Backend returns {alreadyCompleted: true} if done today
        if (res.data.alreadyCompleted) {
          setAlreadyDone(true);
        } else {
          setQuestions(res.data);
        }
      } catch (err) {
        console.error("Quiz fetch error:", err);
        setError(err.response?.data?.message || "Failed to load quiz.");
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, []);

  // ✅ SUBMIT RESULT
  const submitResult = useCallback(async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/quiz/submit",
        { score, total: questions.length },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      if (res.data.badge) setEarnedBadge(res.data.badge.name);
      setShowResult(true);
    } catch (err) {
      console.error("Submit error:", err);
    }
  }, [score, questions]);

  // ✅ HANDLE NEXT
  const handleNext = useCallback(() => {
    if (!selected) return;
    const isCorrect = selected === questions[current].answer;

if (isCorrect) {
  setScore((prev) => prev + 1);
}

setAnswers((prev) => [
  ...prev,
  {
    question: questions[current].question,
    selected: selected,
    correct: questions[current].answer,
    options: questions[current].options,
  },
]);
    setSelected("");
    if (current + 1 < questions.length) {
      setCurrent((prev) => prev + 1);
      setTime(60);
    } else {
      submitResult();
    }
  }, [selected, current, questions, submitResult]);

  // ✅ TIMER
  useEffect(() => {
    if (showResult || alreadyDone || questions.length === 0) return;
    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev === 1) { handleNext(); return 60; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [current, showResult, handleNext, alreadyDone, questions]);

  // ── LOADING ──────────────────────────────────────────────
  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <StudentNavbar />
        <div className="flex flex-col justify-center items-center h-[80vh] gap-3">
          <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Generating today's quiz...</p>
        </div>
      </div>
    );
  }

  // ── ERROR ────────────────────────────────────────────────
  if (error) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <StudentNavbar />
        <div className="flex flex-col justify-center items-center h-[80vh] text-center px-6">
          <div className="text-5xl mb-4">😕</div>
          <h2 className="text-xl font-bold text-gray-700 mb-2">Couldn't load quiz</h2>
          <p className="text-gray-400 text-sm mb-6">{error}</p>
          <button
            onClick={() => navigate("/student-dashboard")}
            className="bg-purple-600 text-white px-6 py-2 rounded-xl"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // ✅ FIX 1 — ALREADY COMPLETED TODAY SCREEN
  if (alreadyDone) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <StudentNavbar />
        <div className="flex flex-col justify-center items-center h-[80vh] text-center px-6">
          <div className="bg-white rounded-3xl shadow-xl p-12 max-w-md w-full">
            <div className="text-7xl mb-6">🎉</div>
            <h1 className="text-2xl font-bold text-gray-800 mb-3">
              You're done for today!
            </h1>
            <p className="text-gray-500 mb-2">
              You've already completed today's quiz.
            </p>
            <p className="text-gray-400 text-sm mb-8">
              Come back tomorrow for a new set of questions!
            </p>

            {/* Countdown hint */}
            <div className="bg-purple-50 rounded-xl p-4 mb-6 text-purple-700 text-sm font-medium">
              🕐 New quiz available at midnight
            </div>

            <button
              onClick={() => navigate("/student-dashboard")}
              className="w-full py-3 rounded-xl bg-linear-to-r from-purple-600 to-indigo-600 text-white font-semibold hover:opacity-90 transition-all"
            >
              Back to Dashboard 🏠
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <StudentNavbar />

      <div className="max-w-3xl mx-auto px-6 py-10">

        {/* RESULT SCREEN */}
        {showResult ? (
          <div className="bg-white p-8 rounded-xl shadow text-center">
            <div className="text-6xl mb-4">🎓</div>
            <h1 className="text-2xl font-bold mb-4">Quiz Completed!</h1>

            <p className="text-lg mb-2">
              Score: <b>{score} / {questions.length}</b>
            </p>

            <p className="mb-4">
              {score >= Math.ceil(questions.length * 0.7) ? "🏆 You Passed!" : "Keep practising! 💪"}
            </p>

            {/* Milestone badge */}
            {earnedBadge && (
              <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-xl mb-4">
                <p className="text-3xl mb-1">🏅</p>
                <p className="font-bold text-yellow-700">Milestone Badge Earned!</p>
                <p className="text-yellow-600 text-sm mt-1">{earnedBadge}</p>
              </div>
            )}

            {!earnedBadge && score >= Math.ceil(questions.length * 0.7) && (
              <div className="text-green-600 font-semibold mb-4">
                🎉 Great job! Keep going to earn milestone badges!
              </div>
            )}

            <p className="text-gray-400 text-sm mb-6">
              Come back tomorrow for a new quiz!
            </p>

            <button
  onClick={() =>
    navigate("/quiz-solutions", { state: { answers } })
  }
  className="w-full py-3 mt-3 rounded-xl border border-purple-600 text-purple-600 font-semibold hover:bg-purple-50"
>
  View Solutions 📖
</button>

            <button
              onClick={() => navigate("/student-dashboard")}
              className="w-full py-3 rounded-xl bg-linear-to-r from-purple-600 to-indigo-600 text-white font-semibold hover:opacity-90"
            >
              Back to Dashboard 🏠
            </button>
          </div>
        ) : (
          <>
            {/* Topic label — shows which lesson today's quiz is about */}
            {questions[0]?.topic && (
              <div className="bg-purple-50 border border-purple-200 rounded-xl px-4 py-2 mb-6 text-purple-700 text-sm font-medium">
                📚 Today's topic: <span className="font-bold">{questions[0].topic}</span>
              </div>
            )}

            {/* HEADER + TIMER */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">
                Question {current + 1} / {questions.length}
              </h2>
              <div className={`px-4 py-2 rounded-lg shadow font-bold ${
                time <= 10 ? "bg-red-100 text-red-600" : "bg-white text-red-500"
              }`}>
                ⏱ {time}s
              </div>
            </div>

            {/* QUESTION CARD */}
            <div className="bg-white p-6 rounded-xl shadow mb-6">
              <h3 className="text-lg font-medium mb-4">
                {questions[current].question}
              </h3>
              <div className="space-y-3">
                {questions[current].options.map((opt, i) => (
                  <div
                    key={i}
                    onClick={() => setSelected(opt)}
                    className={`p-3 border rounded-lg cursor-pointer transition ${
                      selected === opt
                        ? "bg-purple-100 border-purple-500"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    {opt}
                  </div>
                ))}
              </div>
            </div>

            {/* NEXT BUTTON */}
            <button
              onClick={handleNext}
              disabled={!selected}
              className="bg-linear-to-r from-purple-600 to-indigo-600 text-white px-6 py-2 rounded-lg hover:scale-105 transition disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {current === questions.length - 1 ? "Finish ✓" : "Next →"}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default QuizPage;