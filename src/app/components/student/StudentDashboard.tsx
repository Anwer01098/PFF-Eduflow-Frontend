import { BookOpen, ClipboardList, Award, TrendingUp, ArrowRight, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useApp } from "../../context/AppContext";
import { motion } from "motion/react";

const enrolledCourses = [
  { id: 1, name: "React Fundamentals", teacher: "Dr. Smith", progress: 72, grade: 15, color: "from-blue-500 to-cyan-500", nextClass: "Tomorrow 9:00 AM" },
  { id: 2, name: "Data Science 101", teacher: "Dr. Aisha Patel", progress: 45, grade: 12, color: "from-purple-500 to-indigo-500", nextClass: "Wed 11:00 AM" },
  { id: 3, name: "Python Basics", teacher: "Prof. Carlos Rivera", progress: 90, grade: 18, color: "from-green-500 to-emerald-500", nextClass: "Thu 2:00 PM" },
];

const assignments = [
  { name: "Hooks Exercise", course: "React Fundamentals", due: "Mar 28, 2026", status: "pending" },
  { name: "Pandas Lab", course: "Data Science 101", due: "Mar 25, 2026", status: "overdue" },
  { name: "OOP Project", course: "Python Basics", due: "Mar 20, 2026", status: "submitted" },
];

const gradeHistory = [
  { month: "Nov", grade: 11 },
  { month: "Dec", grade: 13 },
  { month: "Jan", grade: 12 },
  { month: "Feb", grade: 15 },
  { month: "Mar", grade: 17 },
];

export default function StudentDashboard() {
  const { darkMode } = useApp();
  const navigate = useNavigate();
  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";

  const avgGrade = Math.round(enrolledCourses.reduce((a, c) => a + c.grade, 0) / enrolledCourses.length * 10) / 10;
  const avgProgress = Math.round(enrolledCourses.reduce((a, c) => a + c.progress, 0) / enrolledCourses.length);

  return (
    <div className="p-6 space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-6 text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold mb-1">Welcome back, Alex! 👋</h1>
            <p className="text-blue-100">You have 2 pending assignments this week. Keep it up!</p>
          </div>
          <button onClick={() => navigate("/student/catalog")} className="flex items-center gap-2 px-5 py-2.5 bg-white text-blue-700 rounded-xl text-sm font-medium hover:bg-blue-50 transition-colors">
            Browse Courses <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Enrolled Courses", value: enrolledCourses.length, icon: BookOpen, color: "bg-blue-50 text-blue-600" },
          { label: "Avg. Progress", value: `${avgProgress}%`, icon: TrendingUp, color: "bg-green-50 text-green-600" },
          { label: "Avg. Grade", value: `${avgGrade}/20`, icon: Award, color: "bg-amber-50 text-amber-600" },
          { label: "Pending Tasks", value: assignments.filter((a) => a.status === "pending").length, icon: ClipboardList, color: "bg-purple-50 text-purple-600" },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className={`${cardBg} border rounded-2xl p-5`}>
            <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
              <s.icon size={20} />
            </div>
            <div className={`text-2xl font-bold ${text} mb-1`}>{s.value}</div>
            <div className={`text-sm ${subtext}`}>{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enrolled Courses */}
        <div className={`${cardBg} border rounded-2xl p-6`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`font-semibold ${text}`}>My Courses</h3>
            <button onClick={() => navigate("/student/catalog")} className="text-blue-600 text-sm hover:underline">View all</button>
          </div>
          <div className="space-y-4">
            {enrolledCourses.map((course) => (
              <div key={course.id} onClick={() => navigate("/student/courses/1")} className={`cursor-pointer rounded-2xl p-4 border transition-all hover:shadow-md ${darkMode ? "border-gray-800 hover:border-gray-700" : "border-gray-100 hover:border-blue-100"}`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center`}>
                    <BookOpen size={18} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-medium text-sm ${text} truncate`}>{course.name}</p>
                    <p className={`text-xs ${subtext}`}>{course.teacher}</p>
                  </div>
                  <span className={`text-sm font-bold ${course.grade >= 14 ? "text-green-600" : course.grade >= 10 ? "text-amber-600" : "text-red-600"}`}>
                    {course.grade}/20
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`flex-1 h-2 rounded-full ${darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
                    <div className={`h-2 rounded-full bg-gradient-to-r ${course.color} transition-all`} style={{ width: `${course.progress}%` }} />
                  </div>
                  <span className={`text-xs ${subtext} flex-shrink-0`}>{course.progress}%</span>
                </div>
                <p className={`text-xs ${subtext} mt-2 flex items-center gap-1`}><Clock size={11} /> Next: {course.nextClass}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Grade Progress Chart */}
          <div className={`${cardBg} border rounded-2xl p-6`}>
            <h3 className={`font-semibold ${text} mb-4`}>Grade Progress</h3>
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={gradeHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#374151" : "#F3F4F6"} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: darkMode ? "#9CA3AF" : "#6B7280" }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 20]} tick={{ fontSize: 11, fill: darkMode ? "#9CA3AF" : "#6B7280" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", backgroundColor: darkMode ? "#1F2937" : "#fff" }} />
                <Line type="monotone" dataKey="grade" stroke="#3B82F6" strokeWidth={2.5} dot={{ fill: "#3B82F6", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Upcoming Assignments */}
          <div className={`${cardBg} border rounded-2xl p-6`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`font-semibold ${text}`}>Assignments</h3>
              <button onClick={() => navigate("/student/assignments")} className="text-blue-600 text-sm hover:underline">View all</button>
            </div>
            <div className="space-y-3">
              {assignments.map((a, i) => (
                <div key={i} className={`flex items-center gap-3 p-3 rounded-xl ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    a.status === "submitted" ? "bg-green-100" : a.status === "overdue" ? "bg-red-100" : "bg-amber-100"
                  }`}>
                    {a.status === "submitted" ? <CheckCircle size={14} className="text-green-600" /> :
                     a.status === "overdue" ? <AlertTriangle size={14} className="text-red-600" /> :
                     <Clock size={14} className="text-amber-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${text} truncate`}>{a.name}</p>
                    <p className={`text-xs ${subtext}`}>{a.course}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-lg text-xs font-medium flex-shrink-0 ${
                    a.status === "submitted" ? "bg-green-100 text-green-700" :
                    a.status === "overdue" ? "bg-red-100 text-red-700" :
                    "bg-amber-100 text-amber-700"
                  }`}>{a.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
