export default function Navbar({ toggle }) {
  return (
    <div className="h-16 bg-white shadow flex items-center justify-between px-6">
      
      {/* Toggle button */}
      <button onClick={toggle} className="text-xl">
        ☰
      </button>

      <h1 className="font-semibold">Admin Dashboard</h1>

      <button
        onClick={() => {
          localStorage.removeItem("adminToken");
          window.location.href = "/login";
        }}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}