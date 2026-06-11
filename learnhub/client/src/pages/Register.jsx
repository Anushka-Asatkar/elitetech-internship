import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      toast.success("Registration Successful 🎉");
      if (form.role === "instructor") navigate("/instructor-form");
      else navigate("/student-dashboard");
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data?.message || "Registration Failed ❌");
    }
  };

  return (
    <div className="flex min-h-screen w-full">

      {/* ── LEFT PANEL ── */}
      <div
        className="hidden lg:flex w-1/2 flex-col items-center justify-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #4f46e5 50%, #7c3aed 100%)" }}
      >
        {/* Blobs */}
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #93c5fd, transparent)", transform: "translate(-40%, -40%)" }} />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #c4b5fd, transparent)", transform: "translate(40%, 40%)" }} />
        <div className="absolute top-1/4 right-10 w-4 h-4 rounded-full bg-blue-300 opacity-60" />
        <div className="absolute top-2/3 left-12 w-3 h-3 rounded-full bg-indigo-300 opacity-50" />
        <div className="absolute bottom-1/3 right-16 w-5 h-5 rounded-full bg-purple-300 opacity-40" />

        {/* Illustration */}
        <svg viewBox="0 0 420 360" className="w-96 z-10" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Laptop base */}
          <rect x="80" y="255" width="260" height="14" rx="7" fill="#93c5fd" opacity="0.5"/>
          {/* Laptop screen */}
          <rect x="110" y="155" width="200" height="135" rx="10" fill="#1e3a8a" opacity="0.9" stroke="#93c5fd" strokeWidth="2"/>
          <rect x="120" y="164" width="180" height="110" rx="6" fill="#1e40af"/>
          {/* Screen: dashboard UI mock */}
          <rect x="128" y="172" width="80" height="7" rx="3" fill="#93c5fd" opacity="0.6"/>
          <rect x="128" y="185" width="164" height="24" rx="4" fill="#1e3a8a" opacity="0.6"/>
          <rect x="135" y="191" width="40" height="6" rx="3" fill="#60a5fa" opacity="0.7"/>
          <rect x="128" y="215" width="50" height="32" rx="4" fill="#3b82f6" opacity="0.5"/>
          <rect x="184" y="215" width="50" height="32" rx="4" fill="#6366f1" opacity="0.5"/>
          <rect x="240" y="215" width="50" height="32" rx="4" fill="#8b5cf6" opacity="0.5"/>
          <rect x="128" y="254" width="164" height="12" rx="3" fill="#1e3a8a" opacity="0.6"/>
          <rect x="133" y="257" width="50" height="5" rx="2" fill="#93c5fd" opacity="0.4"/>
          {/* Laptop hinge */}
          <rect x="195" y="289" width="30" height="10" rx="3" fill="#93c5fd" opacity="0.4"/>
          <rect x="160" y="297" width="100" height="7" rx="3" fill="#93c5fd" opacity="0.3"/>
          {/* Person */}
          <ellipse cx="210" cy="128" rx="26" ry="28" fill="#fcd34d"/>
          {/* Hair */}
          <path d="M184 118 Q185 95 210 92 Q235 95 236 118 Q228 105 210 104 Q192 105 184 118Z" fill="#1e3a8a"/>
          {/* Eyes */}
          <circle cx="202" cy="124" r="3" fill="#1e3a8a"/>
          <circle cx="218" cy="124" r="3" fill="#1e3a8a"/>
          <circle cx="203" cy="123" r="1" fill="#fff"/>
          <circle cx="219" cy="123" r="1" fill="#fff"/>
          {/* Smile */}
          <path d="M203 134 Q210 140 217 134" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" fill="none"/>
          {/* Body */}
          <path d="M178 185 Q185 155 210 152 Q235 155 242 185 Z" fill="#3b82f6"/>
          {/* Arms */}
          <path d="M178 178 Q155 195 148 225" stroke="#fcd34d" strokeWidth="13" strokeLinecap="round" fill="none"/>
          <path d="M242 178 Q265 195 272 225" stroke="#fcd34d" strokeWidth="13" strokeLinecap="round" fill="none"/>
          {/* Hands */}
          <ellipse cx="147" cy="250" rx="15" ry="10" fill="#fcd34d"/>
          <ellipse cx="273" cy="250" rx="15" ry="10" fill="#fcd34d"/>
          {/* Keyboard */}
          <rect x="130" y="295" width="160" height="16" rx="5" fill="#3b82f6" opacity="0.5"/>
          <rect x="137" y="299" width="22" height="5" rx="2" fill="#fff" opacity="0.3"/>
          <rect x="163" y="299" width="22" height="5" rx="2" fill="#fff" opacity="0.3"/>
          <rect x="189" y="299" width="22" height="5" rx="2" fill="#fff" opacity="0.3"/>
          <rect x="215" y="299" width="22" height="5" rx="2" fill="#fff" opacity="0.3"/>
          <rect x="241" y="299" width="22" height="5" rx="2" fill="#fff" opacity="0.3"/>
          {/* Floating badges */}
          <rect x="48" y="155" width="90" height="38" rx="10" fill="#fff" opacity="0.12"/>
          <circle cx="65" cy="174" r="10" fill="#3b82f6" opacity="0.7"/>
          <rect x="80" y="167" width="50" height="5" rx="2" fill="#fff" opacity="0.5"/>
          <rect x="80" y="177" width="36" height="5" rx="2" fill="#fff" opacity="0.3"/>
          <rect x="280" y="120" width="95" height="38" rx="10" fill="#fff" opacity="0.12"/>
          <circle cx="297" cy="139" r="10" fill="#8b5cf6" opacity="0.7"/>
          <rect x="312" y="132" width="50" height="5" rx="2" fill="#fff" opacity="0.5"/>
          <rect x="312" y="142" width="36" height="5" rx="2" fill="#fff" opacity="0.3"/>
          {/* Stars */}
          <path d="M60 90 L63 99 L72 99 L65 105 L68 114 L60 108 L52 114 L55 105 L48 99 L57 99 Z"
            fill="#fcd34d" opacity="0.5"/>
          <path d="M355 200 L357 207 L364 207 L358 211 L361 218 L355 214 L349 218 L352 211 L346 207 L353 207 Z"
            fill="#c4b5fd" opacity="0.5"/>
        </svg>

        {/* Tagline */}
        <div className="z-10 text-center mt-2 px-12">
          <h2 className="text-3xl font-bold text-white">Start your learning journey.</h2>
          <p className="text-blue-200 mt-2 text-sm">Join thousands of students and instructors on LearnHub.</p>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="flex flex-1 items-center justify-center bg-white px-8 py-12">
        <div className="w-full max-w-sm">

          {/* Logo */}
          <div className="flex items-center gap-2 mb-7">
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">L</span>
            </div>
            <span className="font-bold text-gray-800 text-lg">LearnHub</span>
          </div>

          <h2 className="text-2xl font-bold text-gray-800">Create your account</h2>
          <p className="text-gray-400 text-sm mt-1 mb-7">Join LearnHub as a student or instructor</p>

          <form onSubmit={handleRegister} className="space-y-4">

            {/* Name */}
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                required
                className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition-all"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition-all"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Create a password"
                  required
                  className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition-all pr-16"
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-indigo-500 font-medium hover:text-indigo-700">
                  {showPass ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Role */}
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">I want to join as</label>
              <div className="grid grid-cols-2 gap-3">
                {["student", "instructor"].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setForm({ ...form, role: r })}
                    className={`py-3 rounded-xl text-sm font-semibold border-2 transition-all capitalize ${
                      form.role === r
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200"
                        : "border-gray-200 text-gray-500 hover:border-indigo-300 bg-gray-50"
                    }`}
                  >
                    {r === "student" ? "🎓 Student" : "👨‍🏫 Instructor"}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl text-white font-semibold text-sm mt-2 hover:opacity-90 transition-all shadow-lg shadow-indigo-200"
              style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)" }}
            >
              Create Account 🚀
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-6">
            Already have an account?{" "}
            <Link to="/Login" className="text-indigo-600 font-semibold hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>

    </div>
  );
}

export default Register;