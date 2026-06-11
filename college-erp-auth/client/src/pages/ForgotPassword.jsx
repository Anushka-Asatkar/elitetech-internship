import { useState } from "react";
import axios from "axios";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = async () => {
    const res = await axios.post("http://localhost:5000/api/auth/forgot-password", { email });
    alert(res.data.message);
  };

  return (
    <div>
      <h2>Forgot Password</h2>
      <input onChange={e=>setEmail(e.target.value)} placeholder="Enter email"/>
      <button onClick={handleSubmit}>Send Reset Link</button>
    </div>
  );
}