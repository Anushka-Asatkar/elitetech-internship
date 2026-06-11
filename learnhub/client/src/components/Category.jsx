import { FaGlobe, FaServer, FaCode, FaChartBar, FaPalette, FaMobileAlt, FaDatabase, FaLayerGroup, FaBrain, FaShieldAlt } from "react-icons/fa";

function Category() {

  const categories = [
    { icon: <FaGlobe />, name: "Web Development" },
    { icon: <FaServer />, name: "Backend Development" },
    { icon: <FaCode />, name: "Programming" },
    { icon: <FaChartBar />, name: "Data Science" },
    { icon: <FaPalette />, name: "Design" },
    { icon: <FaMobileAlt />, name: "Mobile" },
    { icon: <FaDatabase />, name: "Database" },
    { icon: <FaLayerGroup />, name: "DevOps" },
    { icon: <FaBrain />, name: "AI & Machine Learning" },
    { icon: <FaShieldAlt />, name: "Cybersecurity" },
  ];

  return (
    <div className="px-20 py-20 bg-[#f8f9fc]">

      {/* Heading */}
      <h2 className="text-3xl font-bold mb-2">Browse by Category</h2>

      <p className="text-gray-500 mb-10">
        Pick a topic you're passionate about and dive in
      </p>

      {/* Grid */}
      <div className="grid grid-cols-5 gap-6">

        {categories.map((item, i) => (
          <div
            key={i}
            className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 transition hover:shadow-md hover:-translate-y-1"
          >

            {/* Icon box */}
            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-purple-100 text-purple-600 text-lg">
              {item.icon}
            </div>

            {/* Text */}
            <p className="text-sm font-medium text-gray-800 text-center">
              {item.name}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Category;