import { useState } from "react";
import axios from "axios";
import InstructorNavbar from "../components/InstructorNavbar";
import { useNavigate } from "react-router-dom";

const UploadCourse = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    thumbnail: "",
    duration: "",
  });

  // ✅ NEW — image states
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ NEW — handle image selection
  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    setThumbnailFile(file);
    setThumbnailPreview(URL.createObjectURL(file));
  };

  // ✅ UPDATED — handles image upload then course creation
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let thumbnailUrl = "";

      // 1️⃣ Upload image to Cloudinary first
      if (thumbnailFile) {
        const formData = new FormData();
        formData.append("image", thumbnailFile);
        const uploadRes = await axios.post(
          "http://localhost:5000/api/upload/thumbnail",
          formData,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
        thumbnailUrl = uploadRes.data.url;
      }

      // 2️⃣ Create course with Cloudinary URL
      const res = await axios.post(
        "http://localhost:5000/api/courses",
        { ...form, thumbnail: thumbnailUrl },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      // 👉 redirect to builder page
      navigate(`/course-builder/${res.data._id}`);

    } catch (err) {
      console.error(err);
      alert("Error creating course");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <InstructorNavbar />

      <div className="max-w-2xl mx-auto px-6 py-10">

        {/* BACK */}
        <p
          onClick={() => navigate("/instructor-dashboard")}
          className="cursor-pointer text-gray-500 mb-4"
        >
          ← Back to Dashboard
        </p>

        <h1 className="text-3xl font-bold mb-6">
          Create New Course
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow space-y-5"
        >

          {/* TITLE */}
          <div>
            <label className="block mb-1 font-medium">
              Course Title *
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded-lg"
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="block mb-1 font-medium">
              Description *
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded-lg h-28"
            />
          </div>

          {/* CATEGORY */}
          <div>
            <label className="block mb-1 font-medium">
              Category *
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
              className="w-full border p-3 rounded-lg"
            >
              <option value="">Select category</option>
              <option>Frontend Development</option>
              <option>Backend Development</option>
              <option>Data Science</option>
            </select>
          </div>

          {/* ✅ THUMBNAIL — replaced URL input with file picker */}
          <div>
            <label className="block mb-1 font-medium">
              Thumbnail Image (optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleThumbnailChange}
              className="w-full border p-3 rounded-lg"
            />
            {thumbnailPreview && (
              <img
                src={thumbnailPreview}
                className="mt-3 h-40 rounded-xl object-cover w-full"
                alt="preview"
              />
            )}
          </div>

          {/* DURATION */}
          <div>
            <label className="block mb-1 font-medium">
              Duration in hours
            </label>
            <input
              type="number"
              name="duration"
              value={form.duration}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-linear-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg font-semibold"
          >
            Create Course
          </button>

        </form>
      </div>
    </div>
  );
};

export default UploadCourse;