import { useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function InstructorForm() {
  const [form, setForm] = useState({
    skills: "",
    experience: "",
    linkedin: "",
    portfolio: "",
    bio: "",
  });

  const navigate = useNavigate();

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await API.post("/auth/update-instructor", form);

    toast.success("Request submitted for admin approval ✅");

    // 🔥 LOGOUT USER
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // 🔥 REDIRECT TO LOGIN
    navigate("/");

  } catch (err) {
    console.error(err);
    toast.error("Submission failed ❌");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow w-96">
        <h2 className="text-xl font-bold mb-4">
          Instructor Verification
        </h2>

        <input placeholder="Skills" className="input" onChange={(e)=>setForm({...form, skills:e.target.value})}/>
        <input placeholder="Experience" className="input" onChange={(e)=>setForm({...form, experience:e.target.value})}/>
        <input placeholder="LinkedIn" className="input" onChange={(e)=>setForm({...form, linkedin:e.target.value})}/>
        <input placeholder="Portfolio" className="input" onChange={(e)=>setForm({...form, portfolio:e.target.value})}/>
        <textarea placeholder="Bio" className="input" onChange={(e)=>setForm({...form, bio:e.target.value})}/>

        <button onClick={handleSubmit} className="bg-blue-600 text-white w-full mt-3 p-2 rounded">
          Submit
        </button>
      </div>
    </div>
  );
}