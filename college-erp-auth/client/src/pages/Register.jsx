import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name:"", email:"", password:"" });
  const navigate = useNavigate();

  const handleSubmit = async () => {
  try {
    await axios.post("http://localhost:5000/api/auth/register", form);

   alert("Account created successfully! Please login.");

    navigate("/");   // ✅ redirect to login page
  } catch {
  alert("Registration failed ❌");
}
};

  return (
    <div className="container">
  <div className="left">
    <div className="glass">
      <h2>Create Account</h2>

      <input placeholder="Name" onChange={e => setForm({...form,name:e.target.value})}/>
      <input placeholder="Email" onChange={e => setForm({...form,email:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={e => setForm({...form,password:e.target.value})}/>

      <select onChange={e => setForm({...form,role:e.target.value})}>
        <option value="student">Student</option>
        <option value="admin">Admin</option>
      </select>

      <button onClick={handleSubmit}>Register</button>

      <p className="register-text" onClick={()=>navigate("/")}>
        Already have an account? Login
      </p>
    </div>
  </div>

  <div className="right">
    <div className="circle circle1"></div>
    <div className="circle circle2"></div>
    <div className="circle circle3"></div>

    <div className="right-content">
      <h1>Join Smart ERP 🚀</h1>
      <p>Start your journey today</p>
    </div>
  </div>
</div>
  );
}