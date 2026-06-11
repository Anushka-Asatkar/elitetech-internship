import hero from "../assets/hero.svg";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <div className="px-20 h-screen flex items-center">

      <div className="grid grid-cols-2 gap-10 items-center w-full">

        {/* LEFT */}
        <div className="flex flex-col justify-center space-y-8">

          <p className="bg-purple-100 text-purple-600 px-4 py-2 rounded-full w-fit">
            ⭐ The learning platform built for serious learners
          </p>

          <h1 className="text-6xl font-bold leading-tight">
            Level up your skills with <br />
            <span className="text-purple-600">LearnHub</span>
          </h1>

          <p className="text-gray-600 max-w-xl text-lg">
            Expert-led courses in web development, programming, and more.
            Track your progress, earn badges, and connect with fellow learners.
          </p>

          <div className="flex gap-4">

            {/* Explore Courses */}
            <button
              onClick={() => navigate("/courses")}
              className="btn-primary"
            >
              Explore Courses →
            </button>

            {/* Register */}
            <button
              onClick={() => navigate("/register")}
              className="btn-secondary"
            >
              Get Started Free
            </button>

          </div>

        </div>

        {/* RIGHT (ILLUSTRATION) */}
        <div className="relative flex justify-center items-center">

          {/* Glow effect */}
         <div className="absolute w-105 h-105 bg-purple-200 rounded-full blur-3xl opacity-40"></div>
         
          {/* Image */}
          <img
            src={hero}
            alt="learning"
            className="relative w-[120%] max-w-2xl animate-float"
          />

        </div>

      </div>

    </div>
  );
}

export default Hero;