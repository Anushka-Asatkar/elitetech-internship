import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      toast.success("Welcome back! 🎉");
      if (res.data.user.role === "instructor") navigate("/instructor-dashboard");
      else navigate("/student-dashboard");
    } catch (err) {
  console.error(err);
  const status = err.response?.status;
  const data   = err.response?.data;

  if (status === 404) {
    // ✅ Account was deleted by admin
    toast.error("❌ Account not found. It may have been removed by the admin.");
  } else if (data?.reason) {
    toast.error(`Request rejected: ${data.reason}`);
  } else if (data?.message) {
    toast.error(data.message);
  } else {
    toast.error("Invalid credentials ❌");
  }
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
        <div className="absolute bottom-1/3 left-12 w-3 h-3 rounded-full bg-indigo-300 opacity-50" />
        <div className="absolute top-2/3 right-16 w-5 h-5 rounded-full bg-purple-300 opacity-40" />

        {/* Illustration — person reading/learning */}
        <svg viewBox="0 0 420 360" className="w-96 z-10" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Open book */}
          <path d="M100 235 Q210 215 210 215 Q210 215 320 235 L320 310 Q210 290 210 290 Q210 290 100 310 Z"
            fill="#1e40af" opacity="0.8"/>
          <path d="M100 235 Q210 215 210 215 L210 290 Q210 290 100 310 Z" fill="#3b82f6" opacity="0.7"/>
          <path d="M320 235 Q210 215 210 215 L210 290 Q210 290 320 310 Z" fill="#6366f1" opacity="0.7"/>
          {/* Book spine */}
          <line x1="210" y1="215" x2="210" y2="290" stroke="#93c5fd" strokeWidth="2" opacity="0.6"/>
          {/* Book lines */}
          <line x1="130" y1="248" x2="200" y2="238" stroke="#93c5fd" strokeWidth="1.5" opacity="0.4"/>
          <line x1="130" y1="258" x2="200" y2="249" stroke="#93c5fd" strokeWidth="1.5" opacity="0.4"/>
          <line x1="130" y1="268" x2="200" y2="260" stroke="#93c5fd" strokeWidth="1.5" opacity="0.4"/>
          <line x1="220" y1="238" x2="290" y2="248" stroke="#c4b5fd" strokeWidth="1.5" opacity="0.4"/>
          <line x1="220" y1="249" x2="290" y2="258" stroke="#c4b5fd" strokeWidth="1.5" opacity="0.4"/>
          <line x1="220" y1="260" x2="290" y2="268" stroke="#c4b5fd" strokeWidth="1.5" opacity="0.4"/>
          {/* Person sitting */}
          <ellipse cx="210" cy="148" rx="28" ry="30" fill="#fcd34d"/>
          {/* Hair */}
          <path d="M182 138 Q183 112 210 109 Q237 112 238 138 Q229 122 210 121 Q191 122 182 138Z"
            fill="#7c3aed"/>
          {/* Eyes with glasses */}
          <rect x="197" y="140" width="11" height="8" rx="4" fill="none" stroke="#1e3a8a" strokeWidth="1.5"/>
          <rect x="212" y="140" width="11" height="8" rx="4" fill="none" stroke="#1e3a8a" strokeWidth="1.5"/>
          <line x1="208" y1="144" x2="212" y2="144" stroke="#1e3a8a" strokeWidth="1.5"/>
          <circle cx="203" cy="144" r="2" fill="#1e3a8a"/>
          <circle cx="217" cy="144" r="2" fill="#1e3a8a"/>
          {/* Smile */}
          <path d="M204 158 Q210 164 216 158" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" fill="none"/>
          {/* Body */}
          <path d="M178 200 Q184 168 210 165 Q236 168 242 200 Z" fill="#4f46e5"/>
          {/* Arms holding book */}
          <path d="M178 190 Q155 210 140 232" stroke="#fcd34d" strokeWidth="13" strokeLinecap="round" fill="none"/>
          <path d="M242 190 Q265 210 280 232" stroke="#fcd34d" strokeWidth="13" strokeLinecap="round" fill="none"/>
          <ellipse cx="138" cy="240" rx="16" ry="10" fill="#fcd34d"/>
          <ellipse cx="282" cy="240" rx="16" ry="10" fill="#fcd34d"/>
          {/* Floating elements */}
          {/* Certificate badge */}
          <rect x="42" y="130" width="78" height="55" rx="10" fill="#fff" opacity="0.1"/>
          <rect x="50" y="140" width="62" height="6" rx="3" fill="#fcd34d" opacity="0.6"/>
          <rect x="55" y="152" width="52" height="4" rx="2" fill="#fff" opacity="0.3"/>
          <rect x="55" y="161" width="40" height="4" rx="2" fill="#fff" opacity="0.3"/>
          <rect x="62" y="172" width="28" height="8" rx="4" fill="#3b82f6" opacity="0.6"/>
          {/* Trophy */}
          <path d="M318 140 Q318 128 328 125 Q338 122 340 130 L340 145 Q340 155 328 158 Q316 155 318 145 Z"
            fill="#fcd34d" opacity="0.5"/>
          <rect x="325" y="157" width="6" height="10" rx="2" fill="#fcd34d" opacity="0.5"/>
          <rect x="320" y="166" width="16" height="4" rx="2" fill="#fcd34d" opacity="0.5"/>
          {/* Stars */}
          <path d="M62 80 L65 89 L74 89 L67 95 L70 104 L62 98 L54 104 L57 95 L50 89 L59 89 Z"
            fill="#fcd34d" opacity="0.45"/>
          <path d="M358 85 L360 92 L367 92 L361 96 L364 103 L358 99 L352 103 L355 96 L349 92 L356 92 Z"
            fill="#c4b5fd" opacity="0.5"/>
          <circle cx="348" cy="260" r="5" fill="#93c5fd" opacity="0.4"/>
          <circle cx="72" cy="270" r="4" fill="#a78bfa" opacity="0.4"/>
        </svg>

        {/* Tagline */}
        <div className="z-10 text-center mt-2 px-12">
          <h2 className="text-3xl font-bold text-white">Welcome back, learner!</h2>
          <p className="text-blue-200 mt-2 text-sm">Pick up right where you left off on LearnHub.</p>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="flex flex-1 items-center justify-center bg-white px-8">
        <div className="w-full max-w-sm">

          {/* Logo */}
          <div className="flex items-center gap-2 mb-7">
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">L</span>
            </div>
            <span className="font-bold text-gray-800 text-lg">LearnHub</span>
          </div>

          <h2 className="text-2xl font-bold text-gray-800">Welcome back 👋</h2>
          <p className="text-gray-400 text-sm mt-1 mb-7">Login to continue your learning journey</p>

          <form onSubmit={handleLogin} className="space-y-4">

            {/* Email */}
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
                 value={form.email}
                className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition-all"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-medium text-gray-500">Password</label>
              </div>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                   value={form.password}
                  className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition-all pr-16"
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-indigo-500 font-medium hover:text-indigo-700">
                  {showPass ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl text-white font-semibold text-sm mt-2 hover:opacity-90 transition-all shadow-lg shadow-indigo-200"
              style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)" }}
            >
              Login to LearnHub
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-6">
            Don't have an account?{" "}
            <Link to="/register" className="text-indigo-600 font-semibold hover:underline">
              Create one free
            </Link>
          </p>
        </div>
      </div>

    </div>
  );
}

export default Login;