import { useEffect, useState } from "react";
import API from "../services/api";
import Layout from "../components/Layout";
import { Users, UserCheck, Clock, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";
import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

export default function Dashboard() {
  const [stats, setStats]         = useState({});
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    API.get("/admin/stats").then((res) => setStats(res.data));
    API.get("/admin/chart-data").then((res) => setChartData(res.data));
  }, []);

  // ── Stat cards ──────────────────────────────────────────────────
  const cards = [
    { title: "Users",        value: stats.users,           icon: <Users />,     color: "bg-blue-500"   },
    { title: "Instructors",  value: stats.instructors,     icon: <UserCheck />, color: "bg-green-500"  },
    { title: "Pending",      value: stats.pending,         icon: <Clock />,     color: "bg-yellow-500" },
    { title: "Enrolled",     value: stats.enrolledStudents,icon: <BookOpen />,  color: "bg-purple-500" },
  ];

  // ── Pie chart: students, instructors, courses ────────────────────
  const pieData = {
    labels: ["Enrolled Students", "Instructors", "Courses"],
    datasets: [{
      data: [
        stats.users        || 0,
        stats.instructors  || 0,
        stats.courses      || 0,
      ],
      backgroundColor: ["#8b5cf6", "#10b981", "#f59e0b"],
      borderWidth: 2,
      borderColor: "#fff",
    }],
  };

  // ── Bar: students per course ─────────────────────────────────────
  const studentsPerCourseData = {
    labels: chartData?.studentsPerCourse.map((c) => c.name) || [],
    datasets: [{
      label: "Students Enrolled",
      data: chartData?.studentsPerCourse.map((c) => c.students) || [],
      backgroundColor: "#6366f1",
      borderRadius: 6,
    }],
  };

  // ── Bar: students per instructor ─────────────────────────────────
  const studentsPerInstructorData = {
    labels: chartData?.perInstructor.map((i) => i.name) || [],
    datasets: [{
      label: "Students",
      data: chartData?.perInstructor.map((i) => i.students) || [],
      backgroundColor: "#10b981",
      borderRadius: 6,
    }],
  };

  // ── Bar: courses per instructor ──────────────────────────────────
  const coursesPerInstructorData = {
    labels: chartData?.perInstructor.map((i) => i.name) || [],
    datasets: [{
      label: "Courses",
      data: chartData?.perInstructor.map((i) => i.courses) || [],
      backgroundColor: "#f59e0b",
      borderRadius: 6,
    }],
  };

  const barOptions = (title) => ({
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: title, font: { size: 14, weight: "bold" } },
    },
    scales: {
      y: { beginAtZero: true, ticks: { stepSize: 1 } },
    },
  });

  return (
    <Layout>
      <h2 className="text-2xl font-bold mb-6">Overview</h2>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {cards.map((c, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className={`${c.color} text-white p-6 rounded-2xl shadow flex items-center justify-between`}
          >
            <div>
              <p className="text-sm">{c.title}</p>
              <h3 className="text-3xl font-bold">{c.value ?? 0}</h3>
            </div>
            <div className="text-white opacity-80">{c.icon}</div>
          </motion.div>
        ))}
      </div>

      {/* ── Charts Row 1: Pie + Students per Course ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="text-lg font-bold mb-4 text-gray-700">Platform Overview</h3>
          <div className="flex justify-center">
            <div style={{ width: 280, height: 280 }}>
              <Pie data={pieData} />
            </div>
          </div>
        </div>

        {/* Bar: Students per Course */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <Bar
            data={studentsPerCourseData}
            options={barOptions("Students Enrolled per Course")}
          />
        </div>
      </div>

      {/* ── Charts Row 2: Students per Instructor + Courses per Instructor ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Bar: Students per Instructor */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <Bar
            data={studentsPerInstructorData}
            options={barOptions("Students per Instructor")}
          />
        </div>

        {/* Bar: Courses per Instructor */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <Bar
            data={coursesPerInstructorData}
            options={barOptions("Courses per Instructor")}
          />
        </div>

      </div>
    </Layout>
  );
}