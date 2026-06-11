import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { path: "/",            label: "Dashboard",   icon: LayoutDashboard },
  { path: "/users",       label: "Users",       icon: Users           },
  { path: "/instructors", label: "Instructors", icon: GraduationCap   },
];

export default function Sidebar({ open }) {
  const { pathname } = useLocation();

  return (
    <div
      className={`h-screen bg-gray-900 text-white flex flex-col transition-all duration-300 overflow-hidden ${
        open ? "w-64" : "w-0"
      }`}
    >
      {/* ── Brand ── */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-700">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-sm shrink-0">
          L
        </div>
        <span className="text-lg font-bold tracking-wide whitespace-nowrap">
          LearnHub
        </span>
      </div>

      {/* ── Nav ── */}
      <nav className="flex flex-col gap-1 px-3 mt-4 flex-1">
        <p className="text-xs text-gray-500 uppercase tracking-widest px-3 mb-2">
          Menu
        </p>

        {navItems.map(({ path, label, icon: Icon }) => {
          const active = pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 group whitespace-nowrap ${
                active
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <Icon size={18} className="shrink-0" />
              <span className="text-sm font-medium flex-1">{label}</span>
              {active && (
                <ChevronRight size={14} className="opacity-70 shrink-0" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* ── Footer ── */}
      <div className="px-4 py-4 border-t border-gray-700">
        <p className="text-xs text-gray-600 text-center">LearnHub Admin v1.0</p>
      </div>
    </div>
  );
}