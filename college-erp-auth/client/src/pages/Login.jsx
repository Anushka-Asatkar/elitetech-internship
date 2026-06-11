import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async () => {
    const res = await axios.post("http://localhost:5000/api/auth/login", form);
    localStorage.setItem("token", res.data.token);
    navigate("/dashboard");
  };

    return (
  <div className="container">
    <div className="left">
      <div className="glass">
        <h2>Welcome Back</h2>

        <input
          placeholder="Email"
          onChange={e => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={e => setForm({ ...form, password: e.target.value })}
        />

        <button onClick={handleSubmit}>Login</button>

        <p onClick={() => navigate("/forgot")} className="register-text">
          Forgot Password?
        </p>

        {/* ✅ REGISTER BUTTON */}
        <p
          onClick={() => navigate("/register")}
          className="register-text"
        >
          Don’t have an account? Register
        </p>
      </div>
    </div>

    <div className="right">
      <div className="circle circle1"></div>
      <div className="circle circle2"></div>
      <div className="circle circle3"></div>

      <div className="right-content">
        <h1>Smart College ERP 🎓</h1>
        <p>Secure. Fast. Modern.</p>
      </div>
    </div>
  </div>
);

}