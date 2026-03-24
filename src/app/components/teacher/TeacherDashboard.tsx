import { BookOpen, Users, ClipboardList, TrendingUp, ArrowUp, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { useApp } from "../../context/AppContext";
import { motion } from "motion/react";

const stats = [
  { label: "Active Courses", value: "6", change: "+1 this month", icon: BookOpen, color: "bg-blue-50", iconColor: "text-blue-600", up: true },
  { label: "Total Students", value: "142", change: "+18 this week", icon: Users, color: "bg-green-50", iconColor: "text-green-600", up: true },
  { label: "Pending Submissions", value: "23", change: "3 overdue", icon: ClipboardList, color: "bg-amber-50", iconColor: "text-amber-600", up: false },
  { label: "Avg. Course Rating", value: "4.7", change: "+0.2 this month", icon: TrendingUp, color: "bg-purple-50", iconColor: "text-purple-600", up: true },
];

const gradeDistData = [
  { range: "0-5", count: 3 },
  { range: "6-10", count: 8 },
  { range: "11-14", count: 22 },
  { range: "15-17", count: 45 },
  { range: "18-20", count: 28 },
];

const weeklyData = [
  { day: "Mon", submissions: 4 },
  { day: "Tue", submissions: 8 },
  { day: "Wed", submissions: 3 },
  { day: "Thu", submissions: 12 },
  { day: "Fri", submissions: 7 },
  { day: "Sat", submissions: 1 },
  { day: "Sun", submissions: 0 },
];

const recentSubmissions = [
  { student: "Alex Johnson", course: "React Fundamentals", assignment: "Hooks Exercise", time: "10 min ago", status: "pending", avatar: "AJ", color: "bg-blue-500" },
  { student: "Lisa Thompson", course: "Data Science 101", assignment: "Pandas Lab", time: "2h ago", status: "graded", avatar: "LT", color: "bg-teal-500" },
  { student: "Nadia Malik", course: "React Fundamentals", assignment: "State Management", time: "3h ago", status: "pending", avatar: "NM", color: "bg-rose-500" },
  { student: "Marcus Wang", course: "Python Basics", assignment: "OOP Project", time: "5h ago", status: "graded", avatar: "MW", color: "bg-green-500" },
];

const myCourses = [
  { name: "React Fundamentals", students: 38, status: "published", progress: 72, color: "from-blue-500 to-cyan-500" },
  { name: "Data Science 101", students: 29, status: "published", progress: 45, color: "from-purple-500 to-indigo-500" },
  { name: "Python Basics", students: 52, status: "published", progress: 90, color: "from-green-500 to-emerald-500" },
  { name: "Advanced SQL", students: 0, status: "draft", progress: 20, color: "from-gray-400 to-gray-500" },
];

export default function TeacherDashboard() {
  const { darkMode } = useApp();
  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>Teacher Dashboard</h1>
        <p className={`text-sm ${subtext}`}>Hello, Dr. Smith! Here's your teaching overview.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className={`${cardBg} border rounded-2xl p-5`}>
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center`}>
                <s.icon size={20} className={s.iconColor} />
              </div>
              <span className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg ${s.up ? "bg-green-50 text-green-600" : "bg-amber-50 text-amber-600"}`}>
                {s.up ? <ArrowUp size={11} /> : <AlertTriangle size={11} />}
                {s.change}
              </span>
            </div>
            <div className={`text-3xl font-bold ${text} mb-1`}>{s.value}</div>
            <div className={`text-sm ${subtext}`}>{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`${cardBg} border rounded-2xl p-6`}>
          <h3 className={`font-semibold ${text} mb-1`}>Grade Distribution</h3>
          <p className={`text-sm ${subtext} mb-4`}>Across all your courses</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={gradeDistData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#374151" : "#F3F4F6"} />
              <XAxis dataKey="range" tick={{ fontSize: 12, fill: darkMode ? "#9CA3AF" : "#6B7280" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: darkMode ? "#9CA3AF" : "#6B7280" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", backgroundColor: darkMode ? "#1F2937" : "#fff" }} />
              <Bar dataKey="count" fill="#3B82F6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={`${cardBg} border rounded-2xl p-6`}>
          <h3 className={`font-semibold ${text} mb-1`}>Weekly Submissions</h3>
          <p className={`text-sm ${subtext} mb-4`}>Student submissions this week</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="subGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#374151" : "#F3F4F6"} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: darkMode ? "#9CA3AF" : "#6B7280" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: darkMode ? "#9CA3AF" : "#6B7280" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", backgroundColor: darkMode ? "#1F2937" : "#fff" }} />
              <Area type="monotone" dataKey="submissions" stroke="#8B5CF6" fill="url(#subGrad)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Submissions */}
        <div className={`${cardBg} border rounded-2xl p-6`}>
          <h3 className={`font-semibold ${text} mb-4`}>Recent Submissions</h3>
          <div className="space-y-4">
            {recentSubmissions.map((sub, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full ${sub.color} flex items-center justify-center text-white text-xs font-semibold flex-shrink-0`}>
                  {sub.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${text} truncate`}>{sub.student}</p>
                  <p className={`text-xs ${subtext} truncate`}>{sub.assignment} · {sub.course}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${
                    sub.status === "pending" ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"
                  }`}>
                    {sub.status}
                  </span>
                  <span className={`text-xs ${subtext}`}>{sub.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* My Courses */}
        <div className={`${cardBg} border rounded-2xl p-6`}>
          <h3 className={`font-semibold ${text} mb-4`}>My Courses</h3>
          <div className="space-y-4">
            {myCourses.map((c) => (
              <div key={c.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${c.color} flex items-center justify-center`}>
                      <BookOpen size={11} className="text-white" />
                    </div>
                    <span className={`text-sm font-medium ${text}`}>{c.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs ${subtext}`}>{c.students} students</span>
                    <span className={`px-2 py-0.5 rounded-lg text-xs ${
                      c.status === "published" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                    }`}>{c.status}</span>
                  </div>
                </div>
                <div className={`h-1.5 rounded-full ${darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
                  <div
                    className={`h-1.5 rounded-full bg-gradient-to-r ${c.color} transition-all`}
                    style={{ width: `${c.progress}%` }}
                  />
                </div>
                <p className={`text-xs ${subtext}`}>{c.progress}% content uploaded</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
