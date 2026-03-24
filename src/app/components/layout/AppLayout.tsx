import { useState, useRef, useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import {
  LayoutDashboard, BookOpen, ClipboardList, Brain, User,
  Bell, Search, Moon, Sun, Menu, X, LogOut, Settings,
  ChevronDown, Users, GraduationCap, CheckCircle, BookMarked,
  BarChart2, Award, ChevronRight
} from "lucide-react";
import { useApp, UserRole } from "../../context/AppContext";
import { motion, AnimatePresence } from "motion/react";

const navItems = {
  admin: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
    { label: "User Management", icon: Users, path: "/admin/users" },
    { label: "Teacher Approval", icon: CheckCircle, path: "/admin/teacher-approval" },
    { label: "Classes & Subjects", icon: BookMarked, path: "/admin/classes" },
    { label: "Settings", icon: Settings, path: "/admin/settings" },
  ],
  teacher: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/teacher/dashboard" },
    { label: "My Courses", icon: BookOpen, path: "/teacher/courses" },
    { label: "Assignments", icon: ClipboardList, path: "/teacher/assignments" },
    { label: "Submissions", icon: Award, path: "/teacher/submissions" },
    { label: "AI Analytics", icon: Brain, path: "/teacher/ai-analytics" },
    { label: "Profile", icon: User, path: "/teacher/profile" },
  ],
  student: [
    { label: "Dashboard", icon: LayoutDashboard, path: "/student/dashboard" },
    { label: "Course Catalog", icon: BookOpen, path: "/student/catalog" },
    { label: "Assignments", icon: ClipboardList, path: "/student/assignments" },
    { label: "Grades", icon: BarChart2, path: "/student/grades" },
    { label: "Profile", icon: User, path: "/student/profile" },
  ],
};

const roleLabels: Record<UserRole, string> = {
  admin: "Administrator",
  teacher: "Teacher",
  student: "Student",
};

const roleColors: Record<UserRole, string> = {
  admin: "bg-purple-100 text-purple-700",
  teacher: "bg-blue-100 text-blue-700",
  student: "bg-green-100 text-green-700",
};

const mockNotifications = [
  { id: 1, title: "New submission received", desc: "Alex submitted Assignment #3", time: "5m ago", read: false },
  { id: 2, title: "Teacher approval pending", desc: "Dr. Smith awaiting approval", time: "1h ago", read: false },
  { id: 3, title: "Course published", desc: "React Fundamentals is now live", time: "2h ago", read: true },
];

export default function AppLayout() {
  const { darkMode, toggleDarkMode, currentRole, setCurrentRole, sidebarOpen, setSidebarOpen } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
      if (roleRef.current && !roleRef.current.contains(e.target as Node)) setRoleOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const items = navItems[currentRole];
  const unreadCount = mockNotifications.filter((n) => !n.read).length;

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className={`flex h-screen overflow-hidden ${darkMode ? "dark bg-gray-950" : "bg-[#F8FAFC]"}`}>
      {/* Sidebar */}
      <AnimatePresence initial={false}>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={`flex flex-col w-64 min-h-screen shadow-xl z-30 ${
              darkMode ? "bg-gray-900 border-r border-gray-800" : "bg-white border-r border-gray-100"
            }`}
          >
            {/* Logo */}
            <div className={`flex items-center gap-3 px-6 py-5 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
                <GraduationCap size={20} className="text-white" />
              </div>
              <div>
                <span className={`text-lg font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>EduFlow</span>
                <div className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>LMS Platform</div>
              </div>
            </div>

            {/* Role Switcher */}
            <div className="px-4 py-3" ref={roleRef}>
              <button
                onClick={() => setRoleOpen(!roleOpen)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-all ${
                  darkMode
                    ? "bg-gray-800 text-gray-200 hover:bg-gray-700"
                    : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${roleColors[currentRole]}`}>
                    {roleLabels[currentRole]}
                  </span>
                </div>
                <ChevronDown size={14} className={`transition-transform ${roleOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {roleOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className={`mt-1 rounded-xl shadow-lg border overflow-hidden ${
                      darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
                    }`}
                  >
                    {(["admin", "teacher", "student"] as UserRole[]).map((role) => (
                      <button
                        key={role}
                        onClick={() => {
                          setCurrentRole(role);
                          setRoleOpen(false);
                          navigate(`/${role}/dashboard`);
                        }}
                        className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors ${
                          currentRole === role
                            ? darkMode ? "bg-blue-600/20 text-blue-400" : "bg-blue-50 text-blue-700"
                            : darkMode ? "text-gray-300 hover:bg-gray-700" : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${role === "admin" ? "bg-purple-500" : role === "teacher" ? "bg-blue-500" : "bg-green-500"}`} />
                        {roleLabels[role]}
                        {currentRole === role && <CheckCircle size={12} className="ml-auto" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
              {items.map((item) => {
                const active = isActive(item.path);
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      active
                        ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                        : darkMode
                        ? "text-gray-400 hover:text-white hover:bg-gray-800"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    <item.icon size={18} />
                    <span>{item.label}</span>
                    {active && <ChevronRight size={14} className="ml-auto" />}
                  </button>
                );
              })}
            </nav>

            {/* Bottom */}
            <div className={`p-4 border-t ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
              <button
                onClick={() => navigate("/")}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  darkMode
                    ? "text-red-400 hover:bg-red-900/20"
                    : "text-red-500 hover:bg-red-50"
                }`}
              >
                <LogOut size={18} />
                <span>Log Out</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className={`flex items-center gap-4 px-6 py-4 border-b z-20 ${
          darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100"
        } shadow-sm`}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={`p-2 rounded-lg transition-colors ${
              darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-600"
            }`}
          >
            {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          {/* Search */}
          <div className={`flex-1 max-w-md relative ${darkMode ? "" : ""}`}>
            <Search size={16} className={`absolute left-3 top-1/2 -translate-y-1/2 ${darkMode ? "text-gray-500" : "text-gray-400"}`} />
            <input
              type="text"
              placeholder="Search courses, students, assignments..."
              className={`w-full pl-9 pr-4 py-2 rounded-xl text-sm border transition-all ${
                darkMode
                  ? "bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-500 focus:border-blue-500"
                  : "bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400 focus:border-blue-400 focus:bg-white"
              } outline-none`}
            />
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Dark Mode */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-xl transition-colors ${
                darkMode ? "bg-gray-800 text-yellow-400 hover:bg-gray-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className={`relative p-2 rounded-xl transition-colors ${
                  darkMode ? "bg-gray-800 text-gray-400 hover:bg-gray-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className={`absolute right-0 top-12 w-80 rounded-2xl shadow-xl border overflow-hidden ${
                      darkMode ? "bg-gray-900 border-gray-700" : "bg-white border-gray-100"
                    }`}
                  >
                    <div className={`px-4 py-3 border-b flex items-center justify-between ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
                      <span className={`font-semibold text-sm ${darkMode ? "text-white" : "text-gray-900"}`}>Notifications</span>
                      <span className="text-xs text-blue-500 cursor-pointer hover:underline">Mark all read</span>
                    </div>
                    {mockNotifications.map((n) => (
                      <div
                        key={n.id}
                        className={`flex gap-3 px-4 py-3 border-b cursor-pointer transition-colors ${
                          !n.read
                            ? darkMode ? "bg-blue-950/30" : "bg-blue-50/50"
                            : ""
                        } ${darkMode ? "border-gray-800 hover:bg-gray-800" : "border-gray-50 hover:bg-gray-50"}`}
                      >
                        <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.read ? "bg-gray-300" : "bg-blue-500"}`} />
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${darkMode ? "text-gray-200" : "text-gray-800"}`}>{n.title}</p>
                          <p className={`text-xs ${darkMode ? "text-gray-500" : "text-gray-500"}`}>{n.desc}</p>
                        </div>
                        <span className={`text-xs ${darkMode ? "text-gray-600" : "text-gray-400"} flex-shrink-0`}>{n.time}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-semibold">
                  {currentRole === "admin" ? "A" : currentRole === "teacher" ? "T" : "S"}
                </div>
                <div className="hidden sm:block text-left">
                  <p className={`text-sm font-medium ${darkMode ? "text-gray-200" : "text-gray-800"}`}>
                    {currentRole === "admin" ? "Admin User" : currentRole === "teacher" ? "Dr. Smith" : "Alex Johnson"}
                  </p>
                  <p className={`text-xs ${darkMode ? "text-gray-500" : "text-gray-500"}`}>{roleLabels[currentRole]}</p>
                </div>
                <ChevronDown size={14} className={`${darkMode ? "text-gray-500" : "text-gray-400"}`} />
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className={`absolute right-0 top-12 w-48 rounded-xl shadow-xl border overflow-hidden ${
                      darkMode ? "bg-gray-900 border-gray-700" : "bg-white border-gray-100"
                    }`}
                  >
                    <button className={`w-full flex items-center gap-2 px-4 py-3 text-sm transition-colors ${darkMode ? "text-gray-300 hover:bg-gray-800" : "text-gray-700 hover:bg-gray-50"}`}>
                      <User size={15} /> Profile
                    </button>
                    <button className={`w-full flex items-center gap-2 px-4 py-3 text-sm transition-colors ${darkMode ? "text-gray-300 hover:bg-gray-800" : "text-gray-700 hover:bg-gray-50"}`}>
                      <Settings size={15} /> Settings
                    </button>
                    <div className={`border-t ${darkMode ? "border-gray-800" : "border-gray-100"}`} />
                    <button
                      onClick={() => navigate("/")}
                      className={`w-full flex items-center gap-2 px-4 py-3 text-sm transition-colors ${darkMode ? "text-red-400 hover:bg-gray-800" : "text-red-500 hover:bg-red-50"}`}
                    >
                      <LogOut size={15} /> Log Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className={`flex-1 overflow-y-auto ${darkMode ? "bg-gray-950" : "bg-[#F8FAFC]"}`}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
