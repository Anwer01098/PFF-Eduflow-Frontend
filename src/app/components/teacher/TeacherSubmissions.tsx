import { useState } from "react";
import { FileText, Download, CheckCircle, Clock, X, Loader2, Star, Search, Filter } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { motion, AnimatePresence } from "motion/react";

interface Submission {
  id: number; student: string; avatar: string; color: string; assignment: string; course: string;
  submittedAt: string; status: "pending" | "graded"; grade: number | null; file: string; notes: string;
}

const submissionsData: Submission[] = [
  { id: 1, student: "Alex Johnson", avatar: "AJ", color: "bg-blue-500", assignment: "Hooks Exercise", course: "React Fundamentals", submittedAt: "Mar 23, 2026 9:34 AM", status: "pending", grade: null, file: "hooks_exercise_alex.pdf", notes: "" },
  { id: 2, student: "Lisa Thompson", avatar: "LT", color: "bg-teal-500", assignment: "Pandas Lab", course: "Data Science 101", submittedAt: "Mar 22, 2026 2:15 PM", status: "graded", grade: 16, file: "pandas_lab_lisa.ipynb", notes: "Great work on the visualizations!" },
  { id: 3, student: "Nadia Malik", avatar: "NM", color: "bg-rose-500", assignment: "Hooks Exercise", course: "React Fundamentals", submittedAt: "Mar 23, 2026 11:00 AM", status: "pending", grade: null, file: "submission_nadia.zip", notes: "" },
  { id: 4, student: "Marcus Wang", avatar: "MW", color: "bg-green-500", assignment: "OOP Project", course: "Python Basics", submittedAt: "Mar 20, 2026 4:22 PM", status: "graded", grade: 9, file: "oop_project_marcus.py", notes: "Needs improvement in encapsulation." },
  { id: 5, student: "Emily Chen", avatar: "EC", color: "bg-pink-500", assignment: "Pandas Lab", course: "Data Science 101", submittedAt: "Mar 21, 2026 10:00 AM", status: "graded", grade: 18, file: "emily_pandas.ipynb", notes: "Excellent analysis!" },
  { id: 6, student: "James Park", avatar: "JP", color: "bg-orange-500", assignment: "OOP Project", course: "Python Basics", submittedAt: "Mar 19, 2026 3:40 PM", status: "pending", grade: null, file: "jp_oop.py", notes: "" },
];

export default function TeacherSubmissions() {
  const { darkMode } = useApp();
  const [submissions, setSubmissions] = useState(submissionsData);
  const [selected, setSelected] = useState<Submission | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [gradeInput, setGradeInput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [saving, setSaving] = useState(false);

  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";

  const filtered = submissions.filter((s) => {
    const ms = s.student.toLowerCase().includes(search.toLowerCase()) || s.assignment.toLowerCase().includes(search.toLowerCase());
    const mf = filter === "all" || s.status === filter;
    return ms && mf;
  });

  const openDetail = (sub: Submission) => {
    setSelected(sub);
    setGradeInput(sub.grade !== null ? String(sub.grade) : "");
    setFeedback(sub.notes);
  };

  const handleGrade = async () => {
    if (!selected) return;
    const g = parseInt(gradeInput);
    if (isNaN(g) || g < 0 || g > 20) return;
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSaving(false);
    setSubmissions((prev) => prev.map((s) =>
      s.id === selected.id ? { ...s, status: "graded", grade: g, notes: feedback } : s
    ));
    setSelected({ ...selected, status: "graded", grade: g, notes: feedback });
  };

  return (
    <div className="p-6 space-y-6 flex flex-col" style={{ minHeight: "calc(100vh - 80px)" }}>
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>Submissions</h1>
        <p className={`text-sm ${subtext}`}>Review and grade student submissions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total", count: submissions.length, color: "bg-blue-50 text-blue-700" },
          { label: "Pending", count: submissions.filter((s) => s.status === "pending").length, color: "bg-amber-50 text-amber-700" },
          { label: "Graded", count: submissions.filter((s) => s.status === "graded").length, color: "bg-green-50 text-green-700" },
        ].map((s) => (
          <div key={s.label} className={`${cardBg} border rounded-2xl p-4`}>
            <div className={`text-2xl font-bold ${text}`}>{s.count}</div>
            <div className={`text-sm ${subtext}`}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className={`${cardBg} border rounded-2xl p-4 flex flex-wrap gap-3`}>
        <div className="relative flex-1 min-w-40">
          <Search size={15} className={`absolute left-3 top-1/2 -translate-y-1/2 ${subtext}`} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search submissions..."
            className={`w-full pl-9 pr-4 py-2 rounded-xl text-sm border ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-800"} focus:outline-none`} />
        </div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}
          className={`px-3 py-2 rounded-xl text-sm border ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-700"} focus:outline-none`}>
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="graded">Graded</option>
        </select>
      </div>

      {/* List */}
      <div className={`${cardBg} border rounded-2xl overflow-hidden flex-1`}>
        <table className="w-full">
          <thead>
            <tr className={`border-b text-xs font-semibold uppercase ${darkMode ? "border-gray-800 text-gray-400 bg-gray-800/50" : "border-gray-100 text-gray-500 bg-gray-50"}`}>
              <th className="text-left px-5 py-3">Student</th>
              <th className="text-left px-5 py-3">Assignment</th>
              <th className="text-left px-5 py-3 hidden md:table-cell">Submitted</th>
              <th className="text-left px-5 py-3">Status</th>
              <th className="text-left px-5 py-3">Grade</th>
              <th className="text-right px-5 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((sub) => (
              <tr key={sub.id} className={`border-b ${darkMode ? "border-gray-800 hover:bg-gray-800/40" : "border-gray-50 hover:bg-gray-50/70"} transition-colors`}>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full ${sub.color} flex items-center justify-center text-white text-sm font-semibold flex-shrink-0`}>{sub.avatar}</div>
                    <p className={`text-sm font-medium ${text}`}>{sub.student}</p>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <p className={`text-sm ${text} font-medium`}>{sub.assignment}</p>
                  <p className={`text-xs ${subtext}`}>{sub.course}</p>
                </td>
                <td className={`px-5 py-4 text-sm ${subtext} hidden md:table-cell`}>{sub.submittedAt}</td>
                <td className="px-5 py-4">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                    sub.status === "pending" ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"
                  }`}>
                    {sub.status === "pending" ? <span className="flex items-center gap-1"><Clock size={10} /> Pending</span> : <span className="flex items-center gap-1"><CheckCircle size={10} /> Graded</span>}
                  </span>
                </td>
                <td className={`px-5 py-4 text-sm font-semibold ${
                  sub.grade !== null
                    ? sub.grade >= 16 ? "text-green-600" : sub.grade >= 10 ? "text-amber-600" : "text-red-600"
                    : subtext
                }`}>
                  {sub.grade !== null ? `${sub.grade}/20` : "—"}
                </td>
                <td className="px-5 py-4 text-right">
                  <button onClick={() => openDetail(sub)} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors">
                    {sub.status === "pending" ? "Grade" : "View"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail Drawer */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-end z-50">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={`w-full max-w-lg h-full ${cardBg} flex flex-col shadow-2xl`}
            >
              <div className={`flex items-center justify-between p-6 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
                <h3 className={`font-semibold text-lg ${text}`}>Submission Detail</h3>
                <button onClick={() => setSelected(null)} className={`p-1.5 rounded-lg ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}><X size={18} /></button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                {/* Student Info */}
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl ${selected.color} flex items-center justify-center text-white font-bold text-lg`}>{selected.avatar}</div>
                  <div>
                    <p className={`font-semibold text-lg ${text}`}>{selected.student}</p>
                    <p className={`text-sm ${subtext}`}>{selected.course} · {selected.assignment}</p>
                    <p className={`text-xs ${subtext}`}>{selected.submittedAt}</p>
                  </div>
                </div>

                {/* File Preview */}
                <div className={`rounded-2xl border ${darkMode ? "border-gray-800 bg-gray-800" : "border-gray-100 bg-gray-50"} p-4`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-sm font-medium ${text}`}>Submitted File</span>
                    <button className={`flex items-center gap-1.5 text-xs text-blue-600 hover:underline`}>
                      <Download size={13} /> Download
                    </button>
                  </div>
                  <div className={`h-48 rounded-xl ${darkMode ? "bg-gray-700" : "bg-gray-200"} flex flex-col items-center justify-center`}>
                    <FileText size={40} className={`${subtext} mb-2`} />
                    <p className={`text-sm font-medium ${text}`}>{selected.file}</p>
                    <p className={`text-xs ${subtext}`}>Click download to view</p>
                  </div>
                </div>

                {/* Grading */}
                <div>
                  <label className={`block text-sm font-medium mb-2 ${text}`}>Grade (0–20)</label>
                  <div className="flex gap-3">
                    {[...Array(21)].map((_, i) => (
                      i % 5 === 0 ? (
                        <button
                          key={i}
                          onClick={() => setGradeInput(String(i))}
                          className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${
                            parseInt(gradeInput) === i
                              ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                              : darkMode ? "bg-gray-800 text-gray-300 hover:bg-gray-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                        >
                          {i}
                        </button>
                      ) : null
                    ))}
                  </div>
                  <div className="mt-3">
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={gradeInput}
                      onChange={(e) => setGradeInput(e.target.value)}
                      placeholder="Enter grade (0–20)"
                      className={`w-full px-3 py-2.5 border rounded-xl text-sm ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-800"} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-2 ${text}`}>Feedback</label>
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    rows={4}
                    placeholder="Write feedback for the student..."
                    className={`w-full px-3 py-2.5 border rounded-xl text-sm resize-none ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-800"} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  />
                </div>
              </div>

              <div className={`p-6 border-t ${darkMode ? "border-gray-800" : "border-gray-100"} flex gap-3`}>
                <button onClick={() => setSelected(null)} className={`flex-1 py-3 border rounded-xl text-sm font-medium ${darkMode ? "border-gray-700 text-gray-300" : "border-gray-200 text-gray-600"}`}>
                  Cancel
                </button>
                <button onClick={handleGrade} disabled={saving || !gradeInput} className="flex-1 py-3 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 flex items-center justify-center gap-2 disabled:opacity-60">
                  {saving ? <Loader2 size={16} className="animate-spin" /> : <Star size={16} />} Submit Grade
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
