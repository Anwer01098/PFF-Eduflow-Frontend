import { useState } from "react";
import { Plus, Calendar, Clock, Users, Edit, Trash2, X, Loader2, ClipboardList, AlertTriangle } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { motion, AnimatePresence } from "motion/react";

interface Assignment {
  id: number; title: string; course: string; dueDate: string; submissions: number; total: number;
  status: "active" | "expired" | "draft"; description: string;
}

const assignmentsData: Assignment[] = [
  { id: 1, title: "Hooks Exercise", course: "React Fundamentals", dueDate: "Mar 28, 2026", submissions: 24, total: 38, status: "active", description: "Build a custom hook for form state management." },
  { id: 2, title: "Pandas Lab", course: "Data Science 101", dueDate: "Mar 25, 2026", submissions: 21, total: 29, status: "active", description: "Perform data cleaning and EDA on the provided dataset." },
  { id: 3, title: "OOP Project", course: "Python Basics", dueDate: "Mar 20, 2026", submissions: 52, total: 52, status: "expired", description: "Create a class hierarchy for a library management system." },
  { id: 4, title: "State Management Quiz", course: "React Fundamentals", dueDate: "Apr 5, 2026", submissions: 0, total: 38, status: "draft", description: "Quiz covering Redux vs Context API patterns." },
  { id: 5, title: "SQL Joins Challenge", course: "Advanced SQL", dueDate: "Apr 10, 2026", submissions: 0, total: 0, status: "draft", description: "Complex JOIN queries on the e-commerce database." },
];

const statusConfig = {
  active: { label: "Active", color: "bg-green-100 text-green-700" },
  expired: { label: "Expired", color: "bg-gray-100 text-gray-600" },
  draft: { label: "Draft", color: "bg-amber-100 text-amber-700" },
};

export default function TeacherAssignments() {
  const { darkMode } = useApp();
  const [assignments, setAssignments] = useState(assignmentsData);
  const [showCreate, setShowCreate] = useState(false);
  const [editItem, setEditItem] = useState<Assignment | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title: "", course: "React Fundamentals", dueDate: "", description: "", status: "draft" });

  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";
  const inputCls = `w-full px-3 py-2.5 border rounded-xl text-sm ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-800"} focus:outline-none focus:ring-2 focus:ring-blue-500`;

  const openEdit = (a: Assignment) => {
    setEditItem(a);
    setForm({ title: a.title, course: a.course, dueDate: a.dueDate, description: a.description, status: a.status });
    setShowCreate(true);
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    if (editItem) {
      setAssignments((prev) => prev.map((a) => a.id === editItem.id ? { ...a, ...form, status: form.status as Assignment["status"] } : a));
    } else {
      setAssignments((prev) => [...prev, { id: Date.now(), ...form, status: form.status as Assignment["status"], submissions: 0, total: 0 }]);
    }
    setShowCreate(false);
    setEditItem(null);
    setForm({ title: "", course: "React Fundamentals", dueDate: "", description: "", status: "draft" });
  };

  const handleDelete = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setAssignments((prev) => prev.filter((a) => a.id !== deleteId));
    setDeleteId(null);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Create/Edit Modal */}
      <AnimatePresence>
        {showCreate && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className={`${cardBg} border rounded-3xl shadow-2xl w-full max-w-lg`}>
              <div className={`flex items-center justify-between p-6 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
                <h3 className={`font-semibold text-lg ${text}`}>{editItem ? "Edit Assignment" : "New Assignment"}</h3>
                <button onClick={() => { setShowCreate(false); setEditItem(null); }} className={`p-1.5 rounded-lg ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}><X size={18} /></button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text}`}>Title</label>
                  <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Assignment title..." className={inputCls} />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text}`}>Course</label>
                  <select value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} className={inputCls}>
                    <option>React Fundamentals</option>
                    <option>Data Science 101</option>
                    <option>Python Basics</option>
                    <option>Advanced SQL</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text}`}>Due Date</label>
                  <input type="text" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} placeholder="e.g. Apr 10, 2026" className={inputCls} />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text}`}>Description</label>
                  <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} placeholder="Assignment instructions..." className={`${inputCls} resize-none`} />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text}`}>Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={inputCls}>
                    <option value="draft">Draft</option>
                    <option value="active">Active</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => { setShowCreate(false); setEditItem(null); }} className={`flex-1 py-2.5 border rounded-xl text-sm font-medium ${darkMode ? "border-gray-700 text-gray-300" : "border-gray-200 text-gray-600"}`}>Cancel</button>
                  <button onClick={handleSubmit} disabled={loading || !form.title} className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 flex items-center justify-center gap-2 disabled:opacity-60">
                    {loading && <Loader2 size={16} className="animate-spin" />} {editItem ? "Save Changes" : "Create"}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Modal */}
      <AnimatePresence>
        {deleteId !== null && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className={`${cardBg} border rounded-3xl shadow-2xl w-full max-w-sm p-6 text-center`}>
              <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4"><Trash2 size={24} className="text-red-600" /></div>
              <h3 className={`font-semibold text-lg ${text} mb-2`}>Delete Assignment?</h3>
              <p className={`text-sm ${subtext} mb-6`}>This will permanently delete the assignment and all submissions.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className={`flex-1 py-2.5 border rounded-xl text-sm font-medium ${darkMode ? "border-gray-700 text-gray-300" : "border-gray-200 text-gray-600"}`}>Cancel</button>
                <button onClick={handleDelete} disabled={loading} className="flex-1 py-2.5 bg-red-600 text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2">
                  {loading && <Loader2 size={16} className="animate-spin" />} Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold ${text}`}>Assignments</h1>
          <p className={`text-sm ${subtext}`}>Create and manage course assignments</p>
        </div>
        <button onClick={() => { setEditItem(null); setShowCreate(true); }} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 shadow-md shadow-blue-200">
          <Plus size={16} /> New Assignment
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Active", count: assignments.filter((a) => a.status === "active").length, color: "bg-green-50 text-green-700" },
          { label: "Draft", count: assignments.filter((a) => a.status === "draft").length, color: "bg-amber-50 text-amber-700" },
          { label: "Expired", count: assignments.filter((a) => a.status === "expired").length, color: "bg-gray-50 text-gray-600" },
        ].map((s) => (
          <div key={s.label} className={`${cardBg} border rounded-2xl p-4`}>
            <div className={`text-2xl font-bold ${text} mb-1`}>{s.count}</div>
            <div className={`text-sm ${subtext}`}>{s.label} assignments</div>
          </div>
        ))}
      </div>

      {/* Assignments List */}
      <div className="space-y-4">
        {assignments.map((a) => {
          const cfg = statusConfig[a.status];
          const submissionRate = a.total > 0 ? Math.round((a.submissions / a.total) * 100) : 0;
          return (
            <motion.div key={a.id} layout className={`${cardBg} border rounded-2xl p-5 hover:shadow-md transition-shadow`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <ClipboardList size={18} className="text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className={`font-semibold ${text}`}>{a.title}</h3>
                      <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${cfg.color}`}>{cfg.label}</span>
                    </div>
                    <p className={`text-sm ${subtext} mb-2`}>{a.course}</p>
                    <p className={`text-sm ${subtext} line-clamp-1`}>{a.description}</p>
                    <div className="flex flex-wrap gap-4 mt-3">
                      <span className={`flex items-center gap-1 text-xs ${subtext}`}><Calendar size={12} /> Due: {a.dueDate}</span>
                      <span className={`flex items-center gap-1 text-xs ${subtext}`}><Users size={12} /> {a.submissions}/{a.total} submitted</span>
                    </div>
                    {a.total > 0 && (
                      <div className="flex items-center gap-2 mt-2">
                        <div className={`flex-1 h-1.5 rounded-full ${darkMode ? "bg-gray-800" : "bg-gray-100"} max-w-48`}>
                          <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${submissionRate}%` }} />
                        </div>
                        <span className={`text-xs ${subtext}`}>{submissionRate}%</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-1.5 flex-shrink-0">
                  <button onClick={() => openEdit(a)} className={`p-2 rounded-xl ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}>
                    <Edit size={16} />
                  </button>
                  <button onClick={() => setDeleteId(a.id)} className={`p-2 rounded-xl ${darkMode ? "hover:bg-red-900/30 text-red-400" : "hover:bg-red-50 text-red-500"}`}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
