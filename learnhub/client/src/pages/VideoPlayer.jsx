import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function VideoPlayer() {
  const [summary, setSummary] = useState("");

  const courseId = "YOUR_COURSE_ID"; // replace later

  const handleProgress = async () => {
    await API.post("/courses/progress", {
      courseId,
      progress: 50 // demo (later dynamic)
    });
  };

  const generateSummary = async () => {
    const res = await API.post("/ai/summary", {
      text: "This video explains React basics like components, props, and state management..."
    });

    setSummary(res.data.summary);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="p-8 max-w-4xl mx-auto">

        {/* Video */}
        <div className="bg-black rounded-2xl overflow-hidden shadow-lg">
          <iframe
            className="w-full h-96"
            src="https://www.youtube.com/embed/dGcsHMXbSOA"
            title="Video"
          ></iframe>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-4">
          <button
            onClick={handleProgress}
            className="bg-purple-600 text-white px-4 py-2 rounded"
          >
            Mark Progress
          </button>

          <button
            onClick={generateSummary}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Generate Summary 🤖
          </button>
        </div>

        {/* Summary */}
        {summary && (
          <div className="mt-6 bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-bold mb-2">AI Summary</h3>
            <p>{summary}</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default VideoPlayer;