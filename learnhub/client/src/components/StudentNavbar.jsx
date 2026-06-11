import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

const StudentNavbar = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex justify-between items-center px-10 py-4 border-b bg-white sticky top-0 z-50">

      {/* LOGO */}
      <div className="flex items-center gap-2">
        <img src={logo} className="w-10" alt="logo" />
        <h1 className="text-xl font-bold">
          <span className="text-yellow-500">Learn</span>
          <span className="text-purple-600">Hub</span>
        </h1>
      </div>

      {/* NAV */}
      <div className="flex items-center gap-6">
        <Link to="/courses" className="text-gray-600 hover:text-purple-600 transition-colors">
          Courses
        </Link>
        <Link to="/student-dashboard" className="text-gray-600 hover:text-purple-600 transition-colors">
          Dashboard
        </Link>

        {/* PROFILE DROPDOWN */}
        <div className="relative" ref={dropdownRef}>
          <div
            onClick={() => setOpen(!open)}
            className="cursor-pointer bg-purple-600 text-white w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm hover:bg-purple-700 transition-colors"
          >
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>

          {/* ✅ FIXED: proper positioning + z-index + shadow */}
          {open && (
            <div className="absolute right-0 top-12 bg-white shadow-xl rounded-xl w-48 p-4 z-50 border border-gray-100">
              <div className="flex items-center gap-3 mb-3 pb-3 border-b border-gray-100">
                <div className="bg-purple-100 text-purple-700 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                  {user?.name?.charAt(0)?.toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800 leading-tight">{user?.name}</p>
                  <p className="text-xs text-gray-400">{user?.email}</p>
                </div>
              </div>

              <button
                onClick={logout}
                className="w-full text-left text-red-500 text-sm font-medium hover:text-red-600 hover:bg-red-50 px-2 py-1.5 rounded-lg transition-colors"
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentNavbar;