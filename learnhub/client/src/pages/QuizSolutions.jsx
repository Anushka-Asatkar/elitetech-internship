import { useLocation, useNavigate } from "react-router-dom";
import StudentNavbar from "../components/StudentNavbar";

const QuizSolutions = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const answers = state?.answers || [];

  return (
    <div className="bg-gray-50 min-h-screen">
      <StudentNavbar />

      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-6">
          📖 Quiz Solutions
        </h1>

        {answers.map((item, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow mb-6">
            
            {/* Question */}
            <h3 className="font-semibold mb-4">
              Q{index + 1}. {item.question}
            </h3>

            {/* Options */}
            <div className="space-y-2">
              {item.options.map((opt, i) => {
                const isCorrect =
                  opt?.trim().toLowerCase() === item.correct?.trim().toLowerCase();

                const isSelected =
                  opt?.trim().toLowerCase() === item.selected?.trim().toLowerCase();

                return (
                  <div
                    key={i}
                    className={`p-3 border rounded-lg ${
                      isCorrect
                        ? "bg-green-100 border-green-500"
                        : isSelected
                        ? "bg-red-100 border-red-500"
                        : "bg-gray-50"
                    }`}
                  >
                    {opt}

                    {isCorrect && (
                      <span className="ml-2 text-green-600 font-semibold">
                        ✅ Correct
                      </span>
                    )}

                    {isSelected && !isCorrect && (
                      <span className="ml-2 text-red-600 font-semibold">
                        ❌ Your Answer
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        ))}

        <button
          onClick={() => navigate("/student-dashboard")}
          className="w-full py-3 rounded-xl bg-purple-600 text-white"
        >
          Back to Dashboard 🏠
        </button>
      </div>
    </div>
  );
};

export default QuizSolutions;