import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";


const InstructorNavbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="flex justify-between items-center px-10 py-4 border-b bg-white">

      {/* LOGO */}
      <div className="flex items-center gap-2">
              <img src={logo} className="w-10" />
              <h1 className="text-xl font-bold">
                <span className="text-yellow-500">Learn</span>
                <span className="text-purple-600">Hub</span>
              </h1>
            </div>

      {/* NAV LINKS */}
      <div className="flex items-center gap-6">

        <Link to="/courses" className="hover:text-purple-600">
          Courses
        </Link>

        <Link to="/instructor-dashboard">Dashboard</Link>

        {/* USER AVATAR */}
        {/* <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
          I
        </div> */}

        <button
          onClick={logout}
          className="text-red-500 text-sm"
        >
          Logout
        </button>

      </div>
    </div>
  );
};

export default InstructorNavbar;