import { FaVideo, FaBrain, FaTrophy, FaFire, FaComments, FaChartBar, FaBolt, FaUserCheck } from "react-icons/fa";

function Features() {

  const features = [
    {
      icon: <FaVideo />,
      title: "HD Video Lessons",
      desc: "Watch high-quality video lessons from industry experts at your own pace, on any device.",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: <FaBrain />,
      title: "AI-Powered Summaries",
      desc: "Every lesson comes with an AI-generated summary and key takeaways so you never miss the important stuff.",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: <FaTrophy />,
      title: "Quizzes & Badges",
      desc: "Test your knowledge with module quizzes and earn badges that prove your mastery.",
      color: "bg-yellow-100 text-yellow-600"
    },
    {
      icon: <FaFire />,
      title: "Learning Streaks",
      desc: "Build daily learning habits with streak tracking. Stay consistent and hit your goals faster.",
      color: "bg-orange-100 text-orange-600"
    },
    {
      icon: <FaComments />,
      title: "Group Study Chat",
      desc: "Connect with fellow students in real-time group chats for every course. Learn better together.",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: <FaChartBar />,
      title: "Progress Tracking",
      desc: "See exactly where you are in every course with detailed progress dashboards and completion stats.",
      color: "bg-indigo-100 text-indigo-600"
    },
    {
      icon: <FaBolt />,
      title: "Instant Enrollment",
      desc: "No waiting, no payment. Enroll in any course instantly and start learning within seconds.",
      color: "bg-pink-100 text-pink-600"
    },
    {
      icon: <FaUserCheck />,
      title: "Expert Instructors",
      desc: "Learn from vetted professionals with real-world experience in their fields.",
      color: "bg-teal-100 text-teal-600"
    }
  ];

  return (
    <div className="px-20 py-24 bg-white text-center">

      {/* Heading */}
      <h2 className="text-4xl font-bold mb-4">
        Everything you need to learn faster
      </h2>

      <p className="text-gray-500 mb-16 max-w-2xl mx-auto">
        LearnHub is packed with features designed to keep you focused, motivated,
        and making real progress.
      </p>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-8">

        {features.map((item, i) => (
          <div key={i} className="feature-card text-left">

            {/* Icon */}
            <div className={`w-12 h-12 flex items-center justify-center rounded-lg mb-4 ${item.color}`}>
              {item.icon}
            </div>

            {/* Title */}
            <h3 className="font-semibold text-lg mb-2">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-gray-500 text-sm leading-relaxed">
              {item.desc}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Features;