import { useState } from "react";
import API from "../services/api";

export default function Login() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("adminToken", res.data.token);
      window.location.href = "/";
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex h-screen w-full">

      {/* ── LEFT PANEL ── */}
      <div className="hidden lg:flex w-1/2 flex-col items-center justify-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #f5e6e0 0%, #ecd5cc 50%, #e8c4b8 100%)" }}
      >
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-40 h-40 rounded-full opacity-30"
          style={{ background: "radial-gradient(circle, #c0392b, transparent)", transform: "translate(-40%, -40%)" }} />
        <div className="absolute bottom-0 right-0 w-52 h-52 rounded-full opacity-25"
          style={{ background: "radial-gradient(circle, #8e1a0e, transparent)", transform: "translate(40%, 40%)" }} />
        <div className="absolute top-1/3 right-8 w-5 h-5 rounded-full bg-rose-400 opacity-60" />
        <div className="absolute top-1/4 left-12 w-3 h-3 rounded-full bg-rose-500 opacity-50" />
        <div className="absolute bottom-1/4 left-8 w-4 h-4 rounded-full bg-rose-300 opacity-60" />

        {/* Admin SVG Illustration */}
        <svg viewBox="0 0 400 340" className="w-80 z-10" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Desk */}
          <rect x="60" y="260" width="280" height="14" rx="7" fill="#b5573a" opacity="0.7"/>
          {/* Monitor */}
          <rect x="130" y="170" width="140" height="90" rx="8" fill="#fff" stroke="#b5573a" strokeWidth="3"/>
          <rect x="138" y="178" width="124" height="70" rx="4" fill="#f0e0d8"/>
          {/* Screen graph bars */}
          <rect x="150" y="215" width="16" height="25" rx="3" fill="#c0392b" opacity="0.7"/>
          <rect x="172" y="205" width="16" height="35" rx="3" fill="#e74c3c" opacity="0.8"/>
          <rect x="194" y="210" width="16" height="30" rx="3" fill="#c0392b" opacity="0.7"/>
          <rect x="216" y="198" width="16" height="42" rx="3" fill="#e74c3c" opacity="0.9"/>
          <rect x="238" y="207" width="16" height="33" rx="3" fill="#c0392b" opacity="0.7"/>
          {/* Monitor stand */}
          <rect x="193" y="258" width="14" height="12" rx="2" fill="#b5573a" opacity="0.7"/>
          <rect x="178" y="268" width="44" height="6" rx="3" fill="#b5573a" opacity="0.6"/>
          {/* Person body */}
          <ellipse cx="200" cy="145" rx="22" ry="26" fill="#f4c5a8"/>
          {/* Hair */}
          <ellipse cx="200" cy="126" rx="22" ry="14" fill="#4a2c0a"/>
          {/* Face features */}
          <circle cx="193" cy="143" r="2.5" fill="#4a2c0a"/>
          <circle cx="207" cy="143" r="2.5" fill="#4a2c0a"/>
          <path d="M194 153 Q200 158 206 153" stroke="#4a2c0a" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          {/* Shirt */}
          <path d="M170 195 Q178 168 200 165 Q222 168 230 195 Z" fill="#c0392b"/>
          {/* Arms */}
          <path d="M170 190 Q148 205 145 230" stroke="#f4c5a8" strokeWidth="12" strokeLinecap="round" fill="none"/>
          <path d="M230 190 Q252 205 255 230" stroke="#f4c5a8" strokeWidth="12" strokeLinecap="round" fill="none"/>
          {/* Hands on keyboard */}
          <ellipse cx="145" cy="268" rx="14" ry="9" fill="#f4c5a8"/>
          <ellipse cx="255" cy="268" rx="14" ry="9" fill="#f4c5a8"/>
          {/* Keyboard */}
          <rect x="120" y="262" width="160" height="18" rx="5" fill="#d4a090" opacity="0.8"/>
          <rect x="126" y="266" width="20" height="5" rx="2" fill="#fff" opacity="0.5"/>
          <rect x="150" y="266" width="20" height="5" rx="2" fill="#fff" opacity="0.5"/>
          <rect x="174" y="266" width="20" height="5" rx="2" fill="#fff" opacity="0.5"/>
          <rect x="198" y="266" width="20" height="5" rx="2" fill="#fff" opacity="0.5"/>
          <rect x="222" y="266" width="20" height="5" rx="2" fill="#fff" opacity="0.5"/>
          {/* Speech bubbles */}
          <rect x="55" y="110" width="90" height="36" rx="10" fill="#7b2d2d" opacity="0.75"/>
          <polygon points="90,146 100,156 110,146" fill="#7b2d2d" opacity="0.75"/>
          <circle cx="75" cy="128" r="4" fill="#fff" opacity="0.6"/>
          <circle cx="88" cy="128" r="4" fill="#fff" opacity="0.6"/>
          <circle cx="101" cy="128" r="4" fill="#fff" opacity="0.6"/>
          <circle cx="114" cy="128" r="4" fill="#fff" opacity="0.6"/>
          <rect x="250" y="95" width="90" height="36" rx="10" fill="#7b2d2d" opacity="0.75"/>
          <polygon points="275,131 285,141 295,131" fill="#7b2d2d" opacity="0.75"/>
          <circle cx="268" cy="113" r="4" fill="#fff" opacity="0.6"/>
          <circle cx="281" cy="113" r="4" fill="#fff" opacity="0.6"/>
          <circle cx="294" cy="113" r="4" fill="#fff" opacity="0.6"/>
          <circle cx="307" cy="113" r="4" fill="#fff" opacity="0.6"/>
        </svg>

        {/* Tagline */}
        <div className="z-10 text-center mt-4 px-10">
          <h2 className="text-2xl font-bold text-rose-900">Manage with confidence.</h2>
          <p className="text-rose-700 mt-2 text-sm">Your admin control centre for LearnHub platform.</p>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="flex flex-1 items-center justify-center bg-white px-8">
        <div className="w-full max-w-sm">

          {/* Logo mark */}
          <div className="flex items-center gap-1 mb-6">
            <div className="w-4 h-4 border-2 border-rose-700 rounded-sm"/>
            <div className="w-4 h-4 border-2 border-rose-700 rounded-sm -ml-2 mt-2"/>
          </div>

          <h2 className="text-2xl font-bold text-gray-800">Login to your Account</h2>
          <p className="text-gray-400 text-sm mt-1 mb-7">See what is going on with your platform</p>

          {/* Email */}
          <label className="text-xs text-gray-500 font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@learnhub.com"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 mt-1 mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
          />

          {/* Password */}
          <div className="flex justify-between items-center">
            <label className="text-xs text-gray-500 font-medium">Password</label>
            <span className="text-xs text-rose-600 cursor-pointer hover:underline">Forgot Password?</span>
          </div>
          <div className="relative mt-1 mb-6">
            <input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs"
            >
              {showPass ? "Hide" : "Show"}
            </button>
          </div>

          {/* Login button */}
          <button
            onClick={handleLogin}
            className="w-full py-2.5 rounded-lg text-white font-semibold text-sm transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #c0392b, #8e1a0e)" }}
          >
            Login
          </button>

          {/* Register link */}
          <p className="text-center text-sm text-gray-400 mt-6">
            Not Registered Yet?{" "}
            <span
              onClick={() => (window.location.href = "/register")}
              className="text-rose-600 font-semibold cursor-pointer hover:underline"
            >
              Create an account
            </span>
          </p>
        </div>
      </div>

    </div>
  );
}