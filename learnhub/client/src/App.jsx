import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CoursesPage from "./pages/CoursesPage";
import CourseDetails from "./pages/CourseDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import VideoPlayer from "./pages/VideoPlayer";
import QuizPage from "./pages/QuizPage";
import UploadCourse from "./pages/UploadCourse";
import CourseBuilder from "./pages/CourseBuilder";
import LearnCourse from "./pages/LearnCourse";
import InstructorForm from "./pages/InstructorForm";
import QuizSolutions from "./pages/QuizSolutions";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/course/:id" element={<CourseDetails />} />
        <Route path="/learn/:id" element={<LearnCourse />} />
        <Route path="/register" element={<Register />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/video" element={<VideoPlayer />} />
        <Route path="/quiz-solutions" element={<QuizSolutions />} />
        <Route
          path="/instructor-form"
          element={
            <ProtectedRoute>
              <InstructorForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/course-builder/:courseId"
          element={
            <ProtectedRoute role="instructor">
              <CourseBuilder />
            </ProtectedRoute>
          }
        />

        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/instructor-dashboard" element={<InstructorDashboard />} />

        <Route path="/upload-course" element={<UploadCourse />} />
        <Route path="/course-builder/:courseId" element={<CourseBuilder />} />
      </Routes>
    </Router>
  );
}

export default App;
