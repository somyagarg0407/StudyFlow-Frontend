import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Upload, School, CheckSquare, BarChart2,
  CalendarDays, BookOpen, Users, User,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Notes Upload", icon: Upload, path: "/notes" },
  { label: "Google Classroom", icon: School, path: "/classroom" },
  { label: "Assignments", icon: CheckSquare, path: "/assignments" },
  { label: "PYÉ Analysis", icon: BarChart2, path: "/pyq-analysis" },
  { label: "Study Planner", icon: CalendarDays, path: "/study-planner" },
  { label: "Flashcards", icon: BookOpen, path: "/flashcards" },
  { label: "Community", icon: Users, path: "/community" },
  { label: "Profile", icon: User, path: "/profile" },
];

export default function Sidebar() {
  return (
    <aside className="fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-100 flex flex-col z-30 shadow-sm">
      {/* Brand */}
      <div className="px-5 py-5 flex items-center gap-3 border-b border-gray-100">
        <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-sm">
          <span className="text-white font-bold text-base">S</span>
        </div>
        <div>
          <div className="font-bold text-primary text-sm leading-tight">The Sanctuary</div>
          <div className="text-xs text-gray-400">Focus &amp; Flow</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {navItems.map(({ label, icon: Icon, path }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? "bg-primary-light text-primary font-semibold"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={18}
                  className={isActive ? "text-primary" : "text-gray-400"}
                />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom profile shortcut */}
      <div className="px-3 py-4 border-t border-gray-100">
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
              isActive ? "bg-primary-light text-primary" : "text-gray-600 hover:bg-gray-50"
            }`
          }
        >
          <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center">
            <User size={14} className="text-gray-500" />
          </div>
          <span>Alex Chen</span>
        </NavLink>
      </div>
    </aside>
  );
}
