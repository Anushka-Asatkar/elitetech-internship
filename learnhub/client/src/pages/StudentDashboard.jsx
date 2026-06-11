import { useEffect, useState, useRef } from "react";
import axios from "axios";
import StudentNavbar from "../components/StudentNavbar";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [data, setData] = useState({ enrolledCourses: [], completed: 0, badges: [], user: {}, totalQuizzesSolved: 0 });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("courses");
  const [messages, setMessages] = useState([]);
  const [msgText, setMsgText] = useState("");
  const [sending, setSending] = useState(false);
  const chatEndRef = useRef(null);

  // ✅ FIX 1: Removed top-level `headers` — now inlined inside each useEffect

  // ── Fetch dashboard ──────────────────────────────────────────
  useEffect(() => {
    const headers = { Authorization: `Bearer ${token}` }; // ✅ inlined
    axios
      .get(`${API}/dashboard/student`, { headers })
      .then((res) => {
        setData({
          enrolledCourses: res.data.enrolledCourses || [],
          completed: res.data.completed || 0,
          badges: res.data.badges || [],
          totalQuizzesSolved: res.data.totalQuizzesSolved || 0,
          user: res.data.user || {},
        });
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [token]); // ✅ token is the only real dep now

  // ── Fetch + poll chat when on chat tab ───────────────────────
  useEffect(() => {
    if (activeTab !== "chat") return;
    const headers = { Authorization: `Bearer ${token}` }; // ✅ inlined
    const fetchMsgs = () =>
      axios.get(`${API}/chat`, { headers }).then((r) => setMessages(r.data)).catch(() => {});
    fetchMsgs();
    const interval = setInterval(fetchMsgs, 4000);
    return () => clearInterval(interval);
  }, [activeTab, token]); // ✅ both deps included

  // ── Auto-scroll chat ─────────────────────────────────────────
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!msgText.trim()) return;
    setSending(true);
    const headers = { Authorization: `Bearer ${token}` }; // ✅ inlined
    try {
      const res = await axios.post(`${API}/chat`, { text: msgText }, { headers });
      setMessages((prev) => [...prev, res.data]);
      setMsgText("");
    } catch (e) {
      console.error(e);
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading your dashboard...</p>
        </div>
      </div>
    );
  }


  return (
    <div className="bg-gray-50 min-h-screen">
      <StudentNavbar />

      {/* ── HERO BANNER ── */}
      <div
        className="relative overflow-hidden px-8 py-10"
        style={{ background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 60%, #a855f7 100%)" }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #fff, transparent)", transform: "translate(30%, -30%)" }} />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #fff, transparent)", transform: "translate(-30%, 30%)" }} />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              {/* <p className="text-purple-200 text-sm mb-1 font-medium uppercase tracking-wide">Student Dashboard</p> */}
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Hey, {data.user?.name?.split(" ")[0] || "Learner"} 
              </h1>
              <p className="text-purple-200 text-sm">
                {data.completed > 0
                  ? `You've completed ${data.completed} course${data.completed > 1 ? "s" : ""}. Keep going!`
                  : "Start a course and begin your learning journey!"}
              </p>
            </div>

            {/* Overall progress ring */}
      
          </div>
        </div>
      </div>

      {/* ── STAT CARDS ── */}
      <div className="max-w-6xl mx-auto px-6 -mt-6 mb-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: "📘", label: "Enrolled",  value: data.enrolledCourses.length, color: "from-blue-500 to-blue-600"   },
            { icon: "🎓", label: "Completed", value: data.completed,              color: "from-green-500 to-emerald-600"},
            { icon: "🏅", label: "Badges",    value: data.badges.length,          color: "from-yellow-400 to-orange-500"},
            { icon: "⚡", label: "Quizzes", value: data.totalQuizzesSolved, color: "from-purple-500 to-indigo-600" },
          ].map((s) => (
            <div key={s.label} className={`bg-linear-to-br ${s.color} rounded-2xl p-5 text-white shadow-lg`}>
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-white/80 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-12">

        {/* ── DAILY QUIZ BANNER ── */}
        <div
          className="rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 shadow-lg"
          style={{ background: "linear-gradient(135deg, #1e3a8a, #4f46e5)" }}
        >
          <div className="text-white">
            <h2 className="text-xl font-bold mb-1">⚡ Daily Quiz Challenge</h2>
            <p className="text-blue-200 text-sm">Test your knowledge and earn badges every day!</p>
          </div>
          <button
            onClick={() => navigate("/Quiz")}
            className="bg-white text-indigo-600 font-bold px-6 py-3 rounded-xl hover:scale-105 transition-all shadow-md whitespace-nowrap"
          >
            Take Today's Quiz →
          </button>
        </div>

        {/* ── TABS ── */}
        <div className="flex gap-1 bg-white rounded-2xl p-1 shadow-sm mb-6 w-fit">
          {[
            { id: "courses", label: "📚 My Courses"   },
            { id: "badges",  label: "🏅 Badges"       },
            { id: "chat",    label: "💬 Student Chat" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === t.id
                  ? "bg-linear-to-r from-purple-600 to-indigo-600 text-white shadow-md"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ── COURSES TAB ── */}
        {activeTab === "courses" && (
          <div>
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold text-gray-800">Your Enrolled Courses</h2>
              <button
                onClick={() => navigate("/courses")}
                className="text-sm text-purple-600 font-semibold hover:underline"
              >
                Browse more courses →
              </button>
            </div>

            {data.enrolledCourses.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-sm p-16 text-center">
                <div className="text-6xl mb-4">📚</div>
                <h3 className="text-xl font-bold text-gray-700 mb-2">No courses yet</h3>
                <p className="text-gray-400 mb-6">Start learning by enrolling in a course</p>
                <button
                  onClick={() => navigate("/courses")}
                  className="bg-linear-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-all"
                >
                  Explore Courses
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-5">
                {data.enrolledCourses.map((course) => {
                  if (!course) return null;
                  const prog = data.user?.progress?.find(
                    (p) => p.courseId?.toString() === course._id?.toString()
                  );
                  const done = prog?.completedLessons?.length || 0;
                  const isCompleted = prog?.completed;

                  return (
                    <div
                      key={course._id}
                      onClick={() => navigate(`/learn/${course._id}`)}
                      className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden group border border-gray-100"
                    >
                      <div className="h-36 bg-linear-to-br from-indigo-100 to-purple-100 flex items-center justify-center relative overflow-hidden">
                        {course.thumbnail ? (
                          <img src={course.thumbnail} className="w-full h-full object-cover" alt="" />
                        ) : (
                          <span className="text-5xl">🎓</span>
                        )}
                        {isCompleted && (
                          <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                            ✅ Completed
                          </div>
                        )}
                      </div>

                      <div className="p-5">
                        <h3 className="font-bold text-gray-800 text-base mb-1 group-hover:text-purple-600 transition-colors">
                          {course.title}
                        </h3>
                        <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                          {course.description || "Continue learning this course"}
                        </p>

                        <div>
                          <div className="flex justify-between text-xs text-gray-400 mb-1">
                            <span>{done} lessons done</span>
                            <span className="text-purple-500 font-medium">
                              {isCompleted ? "100%" : `${done > 0 ? Math.round((done / Math.max(done, 1)) * 100) : 0}%`}
                            </span>
                          </div>
                          <div className="w-full bg-gray-100 h-2 rounded-full">
                            <div
                              className={`h-2 rounded-full transition-all ${isCompleted ? "bg-green-500" : "bg-linear-to-r from-purple-500 to-indigo-500"}`}
                              style={{ width: isCompleted ? "100%" : `${Math.min(done * 20, 100)}%` }}
                            />
                          </div>
                        </div>

                        <button className="mt-4 w-full py-2 rounded-xl bg-purple-50 text-purple-600 font-semibold text-sm hover:bg-purple-100 transition-all">
                          {isCompleted ? "Review Course" : "Continue Learning →"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ── BADGES TAB ── */}
        {activeTab === "badges" && (
          <div>
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold text-gray-800">Your Badges</h2>
              <span className="text-sm text-gray-400">{data.badges.length} earned</span>
            </div>

            {data.badges.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-sm p-16 text-center">
                <div className="text-6xl mb-4">🏅</div>
                <h3 className="text-xl font-bold text-gray-700 mb-2">No badges yet</h3>
                <p className="text-gray-400 mb-6">Complete quizzes to earn your first badge!</p>
                <button
                  onClick={() => navigate("/quiz")}
                  className="bg-linear-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90"
                >
                  Take a Quiz ⚡
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {data.badges.map((badge) => (
                  <div
                    key={badge._id}
                    className="bg-white rounded-2xl shadow-sm p-5 flex flex-col items-center text-center border border-yellow-100 hover:shadow-md transition-all"
                  >
                    <div className="w-14 h-14 rounded-full bg-linear-to-br from-yellow-400 to-orange-400 flex items-center justify-center text-2xl mb-3 shadow-md">
                      🏅
                    </div>
                    <p className="font-semibold text-gray-800 text-sm">{badge.name}</p>
                    <p className="text-gray-400 text-xs mt-1">{badge.date}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── CHAT TAB ── */}
        {activeTab === "chat" && (
          <div>
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold text-gray-800">💬 Student Community Chat</h2>
              <span className="text-xs bg-green-100 text-green-600 px-3 py-1 rounded-full font-medium">● Live</span>
            </div>

            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
              {/* Messages */}
              <div className="h-105 overflow-y-auto p-5 space-y-4 bg-gray-50"> {/* ✅ h-105 fixes invalid h-[100] */}
                {messages.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-full text-gray-400">
                    <div className="text-5xl mb-3">💬</div>
                    <p className="font-medium">No messages yet</p>
                    <p className="text-sm">Be the first to say something!</p>
                  </div>
                )}

                {messages.map((msg, i) => {
                  const isMe = msg.name === (data.user?.name || user?.name);
                  return (
                    <div key={i} className={`flex gap-3 ${isMe ? "flex-row-reverse" : ""}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 ${
                        isMe ? "bg-purple-600" : "bg-indigo-500"
                      }`}>
                        {msg.name?.charAt(0)?.toUpperCase()}
                      </div>

                      <div className={`max-w-xs lg:max-w-md ${isMe ? "items-end" : "items-start"} flex flex-col`}>
                        <span className={`text-xs text-gray-400 mb-1 ${isMe ? "text-right" : ""}`}>
                          {isMe ? "You" : msg.name}
                        </span>
                        <div className={`px-4 py-2.5 rounded-2xl text-sm ${
                          isMe
                            ? "bg-linear-to-r from-purple-600 to-indigo-600 text-white rounded-tr-none"
                            : "bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none"
                        }`}>
                          {msg.text}
                        </div>
                        <span className="text-xs text-gray-300 mt-1">
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                    </div>
                  );
                })}
                <div ref={chatEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t border-gray-100 bg-white flex gap-3">
                <input
                  value={msgText}
                  onChange={(e) => setMsgText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
                  placeholder="Type a message and press Enter..."
                  className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 bg-gray-50"
                />
                <button
                  onClick={sendMessage}
                  disabled={sending || !msgText.trim()}
                  className="bg-linear-to-r from-purple-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:opacity-90 transition-all disabled:opacity-50"
                >
                  {sending ? "..." : "Send →"}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default StudentDashboard;