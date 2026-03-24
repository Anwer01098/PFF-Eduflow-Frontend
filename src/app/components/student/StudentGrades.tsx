import { Award, TrendingUp, TrendingDown, BookOpen } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, Legend
} from "recharts";
import { useApp } from "../../context/AppContext";

const gradeHistory = [
  { month: "Sep", react: null, ds: null, python: 12 },
  { month: "Oct", react: null, ds: null, python: 13 },
  { month: "Nov", react: null, ds: 10, python: 14 },
  { month: "Dec", react: null, ds: 11, python: 15 },
  { month: "Jan", react: 12, ds: 12, python: 16 },
  { month: "Feb", react: 14, ds: 13, python: 17 },
  { month: "Mar", react: 15, ds: 12, python: 18 },
];

const radarData = [
  { metric: "Assignments", value: 80 },
  { metric: "Quizzes", value: 72 },
  { metric: "Projects", value: 90 },
  { metric: "Attendance", value: 85 },
  { metric: "Participation", value: 65 },
];

const gradeHistory2 = [
  { assignment: "OOP Project", course: "Python Basics", date: "Mar 20, 2026", grade: 16, feedback: "Excellent use of inheritance!" },
  { assignment: "Pandas Lab", course: "Data Science 101", date: "Mar 15, 2026", grade: 13, feedback: "Good analysis, improve visualization." },
  { assignment: "React Hooks Quiz", course: "React Fundamentals", date: "Mar 10, 2026", grade: 17, feedback: "Near-perfect understanding of hooks." },
  { assignment: "Python Functions", course: "Python Basics", date: "Feb 28, 2026", grade: 15, feedback: "Clean code, could add more error handling." },
  { assignment: "Data Cleaning Lab", course: "Data Science 101", date: "Feb 20, 2026", grade: 11, feedback: "Need to review outlier detection methods." },
  { assignment: "JSX & Components", course: "React Fundamentals", date: "Feb 10, 2026", grade: 14, feedback: "Good component structure, improve naming." },
];

const courseStats = [
  { name: "React Fundamentals", avg: 15.3, highest: 17, lowest: 12, assignments: 3, color: "#3B82F6" },
  { name: "Data Science 101", avg: 12.0, highest: 13, lowest: 11, assignments: 2, color: "#8B5CF6" },
  { name: "Python Basics", avg: 16.3, highest: 18, lowest: 12, assignments: 4, color: "#10B981" },
];

export default function StudentGrades() {
  const { darkMode } = useApp();
  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";

  const overallAvg = Math.round(gradeHistory2.reduce((s, g) => s + g.grade, 0) / gradeHistory2.length * 10) / 10;
  const highest = Math.max(...gradeHistory2.map((g) => g.grade));
  const trend = gradeHistory2[0].grade - gradeHistory2[gradeHistory2.length - 1].grade;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>My Grades</h1>
        <p className={`text-sm ${subtext}`}>Track your academic performance and progress</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Overall Average", value: `${overallAvg}/20`, icon: Award, color: "bg-blue-50 text-blue-600", sub: "All courses" },
          { label: "Highest Grade", value: `${highest}/20`, icon: TrendingUp, color: "bg-green-50 text-green-600", sub: "Best assignment" },
          { label: "Grade Trend", value: trend < 0 ? "Improving" : "Stable", icon: TrendingUp, color: trend < 0 ? "bg-green-50 text-green-600" : "bg-amber-50 text-amber-600", sub: "vs last month" },
          { label: "Assignments", value: gradeHistory2.length, icon: BookOpen, color: "bg-purple-50 text-purple-600", sub: "Graded" },
        ].map((s, i) => (
          <div key={i} className={`${cardBg} border rounded-2xl p-5`}>
            <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
              <s.icon size={20} />
            </div>
            <div className={`text-2xl font-bold ${text} mb-1`}>{s.value}</div>
            <div className={`text-sm ${subtext}`}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Grade Timeline */}
        <div className={`lg:col-span-2 ${cardBg} border rounded-2xl p-6`}>
          <h3 className={`font-semibold ${text} mb-1`}>Grade Timeline</h3>
          <p className={`text-sm ${subtext} mb-4`}>Grade progression across all courses</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={gradeHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#374151" : "#F3F4F6"} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: darkMode ? "#9CA3AF" : "#6B7280" }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 20]} tick={{ fontSize: 11, fill: darkMode ? "#9CA3AF" : "#6B7280" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", backgroundColor: darkMode ? "#1F2937" : "#fff" }} />
              <Legend />
              <Line type="monotone" dataKey="react" name="React" stroke="#3B82F6" strokeWidth={2} dot={{ r: 3 }} connectNulls />
              <Line type="monotone" dataKey="ds" name="Data Science" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 3 }} connectNulls />
              <Line type="monotone" dataKey="python" name="Python" stroke="#10B981" strokeWidth={2} dot={{ r: 3 }} connectNulls />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Radar Chart */}
        <div className={`${cardBg} border rounded-2xl p-6`}>
          <h3 className={`font-semibold ${text} mb-1`}>Performance Radar</h3>
          <p className={`text-sm ${subtext} mb-4`}>Your strengths</p>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke={darkMode ? "#374151" : "#E5E7EB"} />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: darkMode ? "#9CA3AF" : "#6B7280" }} />
              <Radar name="Performance" dataKey="value" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.25} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Course Comparison */}
      <div className={`${cardBg} border rounded-2xl p-6`}>
        <h3 className={`font-semibold ${text} mb-4`}>Course Comparison</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {courseStats.map((c) => (
            <div key={c.name} className={`p-4 rounded-2xl border ${darkMode ? "border-gray-800 bg-gray-800/50" : "border-gray-100 bg-gray-50/50"}`}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} />
                <span className={`text-sm font-medium ${text} truncate`}>{c.name}</span>
              </div>
              <div className={`text-2xl font-bold ${text} mb-2`} style={{ color: c.color }}>{c.avg}/20</div>
              <div className={`text-xs ${subtext} space-y-1`}>
                <div className="flex justify-between"><span>Highest</span><span className="font-medium text-green-600">{c.highest}</span></div>
                <div className="flex justify-between"><span>Lowest</span><span className="font-medium text-red-600">{c.lowest}</span></div>
                <div className="flex justify-between"><span>Assignments</span><span className="font-medium">{c.assignments}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grade History Table */}
      <div className={`${cardBg} border rounded-2xl overflow-hidden`}>
        <div className={`px-5 py-4 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
          <h3 className={`font-semibold ${text}`}>Grade History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b text-xs font-semibold uppercase ${darkMode ? "border-gray-800 text-gray-400 bg-gray-800/50" : "border-gray-100 text-gray-500 bg-gray-50"}`}>
                <th className="text-left px-5 py-3">Assignment</th>
                <th className="text-left px-5 py-3">Course</th>
                <th className="text-left px-5 py-3 hidden md:table-cell">Date</th>
                <th className="text-left px-5 py-3">Grade</th>
                <th className="text-left px-5 py-3 hidden lg:table-cell">Feedback</th>
              </tr>
            </thead>
            <tbody>
              {gradeHistory2.map((g, i) => (
                <tr key={i} className={`border-b ${darkMode ? "border-gray-800 hover:bg-gray-800/40" : "border-gray-50 hover:bg-gray-50/50"} transition-colors`}>
                  <td className={`px-5 py-4 text-sm font-medium ${text}`}>{g.assignment}</td>
                  <td className={`px-5 py-4 text-sm ${subtext}`}>{g.course}</td>
                  <td className={`px-5 py-4 text-sm ${subtext} hidden md:table-cell`}>{g.date}</td>
                  <td className="px-5 py-4">
                    <span className={`text-sm font-bold ${g.grade >= 16 ? "text-green-600" : g.grade >= 12 ? "text-amber-600" : "text-red-600"}`}>
                      {g.grade}/20
                    </span>
                  </td>
                  <td className={`px-5 py-4 text-xs ${subtext} hidden lg:table-cell max-w-xs truncate`}>{g.feedback}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}