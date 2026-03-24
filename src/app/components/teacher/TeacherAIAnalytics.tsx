import { useState } from "react";
import { Brain, AlertTriangle, CheckCircle, Zap, RefreshCw, TrendingDown, TrendingUp, BookOpen, MessageSquare, AlertCircle, X } from "lucide-react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from "recharts";
import { useApp } from "../../context/AppContext";
import { motion, AnimatePresence } from "motion/react";

type RiskLevel = "low" | "medium" | "high";

interface Student {
  id: number; name: string; avatar: string; color: string;
  score: number; attendance: number; submissions: number; risk: RiskLevel;
  trend: "up" | "down" | "stable"; recommendation: string;
}

const studentsData: Student[] = [
  { id: 1, name: "Nadia Malik", avatar: "NM", color: "bg-rose-500", score: 18.2, attendance: 95, submissions: 100, risk: "low", trend: "up", recommendation: "Excellent performance. Consider advanced challenges or peer tutoring role." },
  { id: 2, name: "Alex Johnson", avatar: "AJ", color: "bg-blue-500", score: 15.1, attendance: 88, submissions: 87, risk: "low", trend: "stable", recommendation: "Good progress. Encourage participation in extra-curricular projects." },
  { id: 3, name: "Emily Chen", avatar: "EC", color: "bg-pink-500", score: 12.4, attendance: 75, submissions: 70, risk: "medium", trend: "down", recommendation: "Declining attendance. Schedule a 1:1 meeting and check for external challenges." },
  { id: 4, name: "Lisa Thompson", avatar: "LT", color: "bg-teal-500", score: 11.0, attendance: 72, submissions: 65, risk: "medium", trend: "down", recommendation: "Grade trend falling. Provide additional resources and structured support." },
  { id: 5, name: "Marcus Wang", avatar: "MW", color: "bg-green-500", score: 7.5, attendance: 55, submissions: 45, risk: "high", trend: "down", recommendation: "⚠️ HIGH RISK. Immediate intervention needed. Contact student and academic counselor." },
  { id: 6, name: "James Park", avatar: "JP", color: "bg-orange-500", score: 6.2, attendance: 48, submissions: 33, risk: "high", trend: "down", recommendation: "⚠️ HIGH RISK. Very low engagement. Consider learning disability support referral." },
];

const riskConfig: Record<RiskLevel, { label: string; bgColor: string; textColor: string; borderColor: string; dotColor: string }> = {
  low: { label: "Low Risk", bgColor: "bg-green-100", textColor: "text-green-700", borderColor: "border-green-200", dotColor: "bg-green-500" },
  medium: { label: "Medium Risk", bgColor: "bg-amber-100", textColor: "text-amber-700", borderColor: "border-amber-200", dotColor: "bg-amber-500" },
  high: { label: "High Risk", bgColor: "bg-red-100", textColor: "text-red-700", borderColor: "border-red-200", dotColor: "bg-red-500" },
};

const radarData = [
  { metric: "Grades", low: 90, medium: 65, high: 40 },
  { metric: "Attendance", low: 95, medium: 72, high: 50 },
  { metric: "Submissions", low: 95, medium: 68, high: 39 },
  { metric: "Engagement", low: 85, medium: 60, high: 30 },
  { metric: "Progress", low: 88, medium: 62, high: 35 },
];

export default function TeacherAIAnalytics() {
  const { darkMode } = useApp();
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [aiAvailable, setAiAvailable] = useState(true);
  const [selected, setSelected] = useState<Student | null>(null);
  const [filter, setFilter] = useState<RiskLevel | "all">("all");

  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";

  const handleAnalyze = async () => {
    setAnalyzing(true);
    await new Promise((r) => setTimeout(r, 2500));
    setAnalyzing(false);
    setAnalyzed(true);
  };

  const filtered = studentsData.filter((s) => filter === "all" || s.risk === filter);
  const highRisk = studentsData.filter((s) => s.risk === "high");

  const barData = studentsData.map((s) => ({
    name: s.name.split(" ")[0],
    score: s.score,
    fill: s.risk === "high" ? "#EF4444" : s.risk === "medium" ? "#F59E0B" : "#10B981",
  }));

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className={`text-2xl font-bold ${text} flex items-center gap-2`}>
            <Brain size={24} className="text-purple-600" /> AI Analytics
          </h1>
          <p className={`text-sm ${subtext}`}>Student risk prediction powered by machine learning</p>
        </div>
        <div className="flex items-center gap-3">
          {!aiAvailable && (
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 text-amber-700 rounded-xl text-sm font-medium">
              <AlertCircle size={14} /> AI Unavailable (Fallback Mode)
            </span>
          )}
          <button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl text-sm font-medium hover:from-purple-700 hover:to-indigo-700 shadow-md shadow-purple-200 disabled:opacity-70 transition-all"
          >
            {analyzing ? (
              <><RefreshCw size={16} className="animate-spin" /> Analyzing...</>
            ) : (
              <><Zap size={16} /> Analyze Risk</>
            )}
          </button>
        </div>
      </div>

      {/* Loading State */}
      <AnimatePresence>
        {analyzing && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className={`${cardBg} border rounded-2xl p-8 text-center`}
          >
            <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Brain size={32} className="text-purple-600" />
            </div>
            <h3 className={`font-semibold text-lg ${text} mb-2`}>AI is analyzing student data...</h3>
            <p className={`text-sm ${subtext} mb-4`}>Processing grades, attendance, and engagement patterns</p>
            <div className={`h-2 rounded-full ${darkMode ? "bg-gray-800" : "bg-gray-100"} max-w-xs mx-auto overflow-hidden`}>
              <motion.div
                className="h-2 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "95%" }}
                transition={{ duration: 2.2 }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* High Risk Alert */}
      {analyzed && highRisk.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-200 rounded-2xl p-5"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-red-800 font-semibold mb-1">⚠️ Urgent: {highRisk.length} High-Risk Student{highRisk.length > 1 ? "s" : ""} Detected</h3>
              <p className="text-red-700 text-sm mb-2">These students require immediate intervention:</p>
              <div className="flex flex-wrap gap-2">
                {highRisk.map((s) => (
                  <span key={s.id} onClick={() => setSelected(s)} className="px-3 py-1 bg-red-100 border border-red-300 text-red-700 rounded-lg text-sm font-medium cursor-pointer hover:bg-red-200 transition-colors">
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Risk Summary */}
      <div className="grid grid-cols-3 gap-4">
        {(["low", "medium", "high"] as RiskLevel[]).map((level) => {
          const count = studentsData.filter((s) => s.risk === level).length;
          const cfg = riskConfig[level];
          return (
            <button
              key={level}
              onClick={() => setFilter(filter === level ? "all" : level)}
              className={`${cardBg} border-2 rounded-2xl p-4 text-left transition-all hover:shadow-md ${
                filter === level ? `${cfg.borderColor} ring-2 ring-offset-1 ${level === "low" ? "ring-green-400" : level === "medium" ? "ring-amber-400" : "ring-red-400"}` : "border-gray-100 dark:border-gray-800"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-3 h-3 rounded-full ${cfg.dotColor}`} />
                <span className={`text-sm font-medium ${cfg.textColor}`}>{cfg.label}</span>
              </div>
              <div className={`text-3xl font-bold ${text}`}>{count}</div>
              <div className={`text-xs ${subtext}`}>students</div>
            </button>
          );
        })}
      </div>

      {/* Charts */}
      {analyzed && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={`${cardBg} border rounded-2xl p-6`}>
            <h3 className={`font-semibold ${text} mb-1`}>Score Distribution by Student</h3>
            <p className={`text-sm ${subtext} mb-4`}>Color coded by risk level</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#374151" : "#F3F4F6"} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: darkMode ? "#9CA3AF" : "#6B7280" }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 20]} tick={{ fontSize: 11, fill: darkMode ? "#9CA3AF" : "#6B7280" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", backgroundColor: darkMode ? "#1F2937" : "#fff" }} />
                <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className={`${cardBg} border rounded-2xl p-6`}>
            <h3 className={`font-semibold ${text} mb-1`}>Risk Factor Comparison</h3>
            <p className={`text-sm ${subtext} mb-4`}>Low vs Medium vs High risk profiles</p>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke={darkMode ? "#374151" : "#E5E7EB"} />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: darkMode ? "#9CA3AF" : "#6B7280" }} />
                <Radar name="Low" dataKey="low" stroke="#10B981" fill="#10B981" fillOpacity={0.2} />
                <Radar name="Medium" dataKey="medium" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.2} />
                <Radar name="High" dataKey="high" stroke="#EF4444" fill="#EF4444" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Students Table */}
      <div className={`${cardBg} border rounded-2xl overflow-hidden`}>
        <div className={`flex items-center justify-between px-5 py-4 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
          <h3 className={`font-semibold ${text}`}>Student Risk Table</h3>
          {!analyzed && (
            <span className={`text-xs ${subtext}`}>Click "Analyze Risk" to get AI predictions</span>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b text-xs font-semibold uppercase ${darkMode ? "border-gray-800 text-gray-400 bg-gray-800/50" : "border-gray-100 text-gray-500 bg-gray-50"}`}>
                <th className="text-left px-5 py-3">Student</th>
                <th className="text-left px-5 py-3">Score</th>
                <th className="text-left px-5 py-3">Attendance</th>
                <th className="text-left px-5 py-3">Submissions</th>
                <th className="text-left px-5 py-3">Trend</th>
                <th className="text-left px-5 py-3">Risk Level</th>
                <th className="text-right px-5 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((student) => {
                const cfg = riskConfig[student.risk];
                return (
                  <tr key={student.id} className={`border-b ${darkMode ? "border-gray-800 hover:bg-gray-800/40" : "border-gray-50 hover:bg-gray-50/70"} transition-colors`}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full ${student.color} flex items-center justify-center text-white text-sm font-semibold flex-shrink-0`}>{student.avatar}</div>
                        <span className={`text-sm font-medium ${text}`}>{student.name}</span>
                      </div>
                    </td>
                    <td className={`px-5 py-4 text-sm font-semibold ${student.score >= 14 ? "text-green-600" : student.score >= 10 ? "text-amber-600" : "text-red-600"}`}>
                      {student.score}/20
                    </td>
                    <td className={`px-5 py-4 text-sm ${subtext}`}>{student.attendance}%</td>
                    <td className={`px-5 py-4 text-sm ${subtext}`}>{student.submissions}%</td>
                    <td className="px-5 py-4">
                      <span className={`flex items-center gap-1 text-xs font-medium ${
                        student.trend === "up" ? "text-green-600" : student.trend === "down" ? "text-red-600" : "text-gray-500"
                      }`}>
                        {student.trend === "up" ? <TrendingUp size={13} /> : student.trend === "down" ? <TrendingDown size={13} /> : "→"}
                        {student.trend}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {analyzed ? (
                        <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${cfg.bgColor} ${cfg.textColor}`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${cfg.dotColor}`} />
                          {cfg.label}
                        </span>
                      ) : (
                        <span className={`text-xs ${subtext}`}>—</span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setSelected(student)}
                        className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Panel */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className={`${cardBg} border rounded-3xl shadow-2xl w-full max-w-md`}>
              <div className={`flex items-center justify-between p-6 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
                <h3 className={`font-semibold text-lg ${text}`}>Student Analysis</h3>
                <button onClick={() => setSelected(null)} className={`p-1.5 rounded-lg ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}><X size={18} /></button>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl ${selected.color} flex items-center justify-center text-white text-xl font-bold`}>{selected.avatar}</div>
                  <div>
                    <p className={`font-semibold text-lg ${text}`}>{selected.name}</p>
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${riskConfig[selected.risk].bgColor} ${riskConfig[selected.risk].textColor}`}>
                      {riskConfig[selected.risk].label}
                    </span>
                  </div>
                </div>

                <div className={`grid grid-cols-3 gap-3 p-4 rounded-2xl ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}>
                  {[
                    { label: "Score", value: `${selected.score}/20` },
                    { label: "Attendance", value: `${selected.attendance}%` },
                    { label: "Submissions", value: `${selected.submissions}%` },
                  ].map((m) => (
                    <div key={m.label} className="text-center">
                      <div className={`font-bold text-xl ${text}`}>{m.value}</div>
                      <div className={`text-xs ${subtext}`}>{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className={`p-4 rounded-2xl border-l-4 ${
                  selected.risk === "high" ? "border-red-500 bg-red-50" : selected.risk === "medium" ? "border-amber-500 bg-amber-50" : "border-green-500 bg-green-50"
                }`}>
                  <p className={`text-sm font-semibold mb-1 ${selected.risk === "high" ? "text-red-800" : selected.risk === "medium" ? "text-amber-800" : "text-green-800"}`}>
                    AI Recommendation
                  </p>
                  <p className={`text-sm ${selected.risk === "high" ? "text-red-700" : selected.risk === "medium" ? "text-amber-700" : "text-green-700"}`}>
                    {selected.recommendation}
                  </p>
                </div>

                <button className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700">
                  <MessageSquare size={16} /> Send Message to Student
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}