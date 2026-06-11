import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // 📥 Fetch users
  const fetchUsers = () => {
    API.get("/admin/users")
      .then((res) => setUsers(res.data))
      .catch(() => toast.error("Failed to fetch users"));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔍 Search + Filter
  const filteredUsers = users.filter((u) => {
    const matchesSearch = u.email
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || u.role === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <Layout>
      <h2 className="text-2xl font-bold mb-6">Users</h2>

      {/* 🔍 Search + Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <input
          type="text"
          placeholder="Search by email..."
          className="border p-2 rounded w-full md:w-1/2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded w-full md:w-1/4"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="student">Students</option>
          <option value="instructor">Instructors</option>
        </select>
      </div>

      {/* 📊 Table */}
      <div className="bg-white rounded-xl shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Role</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((u) => (
              <tr key={u._id} className="border-t hover:bg-gray-50">
                <td className="p-4">{u.email}</td>
                <td className="p-4 capitalize">{u.role}</td>
                <td className="p-4">
                  <button
                    onClick={() => setSelectedUser(u)}
                    className="flex items-center gap-1 bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* ❌ No Data */}
        {filteredUsers.length === 0 && (
          <p className="text-center p-4 text-gray-500">
            No users found
          </p>
        )}
      </div>

      {/* 🧾 DELETE CONFIRMATION MODAL */}
      {selectedUser && (
        <div
          onClick={() => setSelectedUser(null)}
          className="fixed inset-0 flex items-center justify-center bg-black/40 z-50"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-6 rounded-xl shadow-lg w-80"
          >
            <h3 className="text-lg font-semibold mb-3">
              Confirm Delete
            </h3>

            <p className="text-sm text-gray-500 mb-5">
              Delete{" "}
              <span className="font-semibold">
                {selectedUser.email}
              </span>
              ?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setSelectedUser(null)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                disabled={loading}
                onClick={async () => {
                  try {
                    setLoading(true);
                    await API.delete(
                      `/admin/user/${selectedUser._id}`
                    );
                    toast.success("User deleted");
                    setSelectedUser(null);
                    fetchUsers();
                  } catch {
                    toast.error("Delete failed");
                  } finally {
                    setLoading(false);
                  }
                }}
                className="bg-red-500 text-white px-4 py-2 rounded-lg"
              >
                {loading ? "Deleting..." : "Delete"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </Layout>
  );
}