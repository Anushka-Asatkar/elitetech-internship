import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";
import toast from "react-hot-toast";

export default function Instructors() {
  const [list, setList] = useState([]);
  const [selected, setSelected] = useState(null);
  const [rejectModal, setRejectModal] = useState(null);
  const [reason, setReason] = useState("");

  const fetchInstructors = () => {
    API.get("/admin/instructors")
      .then((res) => setList(res.data))
      .catch(() => toast.error("Failed to fetch instructors"));
  };

  useEffect(() => {
    fetchInstructors();
  }, []);

  // ✅ Approve
  const approve = async (id) => {
    try {
      await API.put(`/admin/instructor/${id}/approve`);
      toast.success("Instructor approved");
      fetchInstructors();
    } catch {
      toast.error("Approval failed");
    }
  };

  // ❌ Reject with modal
  const submitReject = async () => {
    try {
      await API.put(`/admin/instructor/${rejectModal}/reject`, {
        reason,
      });
      toast.success("Instructor rejected");
      setRejectModal(null);
      setReason("");
      fetchInstructors();
    } catch {
      toast.error("Failed to reject");
    }
  };

  // 🗑 Delete
  const deleteInstructor = async (id) => {
    try {
      await API.delete(`/admin/instructor/${id}`);
      toast.success("Instructor deleted");
      fetchInstructors();
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  return (
    <Layout>
      <h2 className="text-2xl font-bold mb-6">
        Instructor Requests
      </h2>

      <div className="grid gap-4">
        {list.map((i) => (
          <div
            key={i._id}
            className="bg-white p-5 rounded-xl shadow flex justify-between items-center"
          >
            {/* BASIC INFO */}
            <div>
              <p className="font-semibold text-lg">{i.email}</p>

              <span
                className={`text-sm ${
                  i.status === "pending"
                    ? "text-yellow-500"
                    : i.status === "rejected"
                    ? "text-red-500"
                    : "text-green-500"
                }`}
              >
                {i.status}
              </span>
            </div>

            {/* ACTIONS */}
            <div className="flex gap-2">
              <button
                onClick={() => setSelected(i)}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg"
              >
                View Profile
              </button>

              {i.status === "pending" && (
                <>
                  <button
                    onClick={() => approve(i._id)}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => setRejectModal(i._id)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
                  >
                    Reject
                  </button>
                </>
              )}

              {i.status === "rejected" && (
                <button
                  onClick={() => deleteInstructor(i._id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 🔵 PROFILE MODAL */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white p-6 rounded-xl w-100"
          >
            <h2 className="text-xl font-bold mb-3">
              Instructor Profile
            </h2>

            <p><b>Email:</b> {selected.email}</p>
            <p><b>Skills:</b> {selected.skills || "N/A"}</p>
            <p><b>Experience:</b> {selected.experience || "N/A"}</p>
            <p><b>LinkedIn:</b> {selected.linkedin || "N/A"}</p>
            <p><b>Portfolio:</b> {selected.portfolio || "N/A"}</p>
            <p><b>Bio:</b> {selected.bio || "N/A"}</p>

            {selected.certificate && (
              <a
                href={`http://localhost:5000/uploads/${selected.certificate}`}
                target="_blank"
                className="text-blue-500 underline"
              >
                View Certificate
              </a>
            )}

            <button
              onClick={() => setSelected(null)}
              className="mt-4 bg-gray-300 px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* 🟡 REJECTION MODAL */}
      {rejectModal && (
        <div
          onClick={() => setRejectModal(null)}
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white p-6 rounded-xl w-87.5"
          >
            <h2 className="text-lg font-bold mb-3">
              Enter Rejection Reason
            </h2>

            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full border p-2 rounded mb-4"
              placeholder="Enter reason..."
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setRejectModal(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={submitReject}
                className="bg-yellow-500 text-white px-4 py-2 rounded"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}