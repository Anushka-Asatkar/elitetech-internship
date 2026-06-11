import { useMemo } from "react";

export default function Dashboard() {

  const role = useMemo(() => {
    const token = localStorage.getItem("token");
    if (!token) return null;

    try {
      const decoded = JSON.parse(atob(token.split('.')[1]));
      return decoded.role;
    } catch {
      return null;
    }
  }, []);

  return (
    <div>
      {role === "admin" ? (
        <h1>Admin Dashboard 👑</h1>
      ) : (
        <h1>Student Dashboard 🎓</h1>
      )}
    </div>
  );
}