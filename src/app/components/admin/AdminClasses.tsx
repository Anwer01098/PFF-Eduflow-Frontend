import { useState } from "react";
import { Plus, Search, Edit, Trash2, BookMarked, Users, X, Loader2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { motion, AnimatePresence } from "motion/react";

interface Class { id: number; name: string; subject: string; teacher: string; students: number; grade: string; schedule: string; color: string; }

const classesData: Class[] = [
  { id: 1, name: "CS-101", subject: "Introduction to Programming", teacher: "Dr. Sarah Lee", students: 32, grade: "Year 1", schedule: "Mon/Wed 9:00 AM", color: "from-blue-500 to-cyan-500" },
  { id: 2, name: "MATH-201", subject: "Linear Algebra", teacher: "Dr. Aisha Patel", students: 28, grade: "Year 2", schedule: "Tue/Thu 11:00 AM", color: "from-purple-500 to-indigo-500" },
  { id: 3, name: "ENG-102", subject: "Technical Writing", teacher: "Prof. Carlos Rivera", students: 40, grade: "Year 1", schedule: "Fri 2:00 PM", color: "from-green-500 to-emerald-500" },
  { id: 4, name: "DATA-301", subject: "Data Science Fundamentals", teacher: "Dr. Sarah Lee", students: 22, grade: "Year 3", schedule: "Mon/Wed/Fri 1:00 PM", color: "from-orange-500 to-amber-500" },
  { id: 5, name: "WEB-202", subject: "Full Stack Development", teacher: "Michael Torres", students: 18, grade: "Year 2", schedule: "Tue/Thu 3:00 PM", color: "from-rose-500 to-pink-500" },
];

interface FormState { name: string; subject: string; teacher: string; grade: string; schedule: string; }

export default function AdminClasses() {
  const { darkMode } = useApp();
  const [classes, setClasses] = useState(classesData);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<Class | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<FormState>({ name: "", subject: "", teacher: "", grade: "Year 1", schedule: "" });

  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";
  const inputCls = `w-full px-3 py-2.5 border rounded-xl text-sm ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-800"} focus:outline-none focus:ring-2 focus:ring-blue-500`;

  const filtered = classes.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.subject.toLowerCase().includes(search.toLowerCase()) ||
    c.teacher.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => {
    setEditItem(null);
    setForm({ name: "", subject: "", teacher: "", grade: "Year 1", schedule: "" });
    setShowForm(true);
  };

  const openEdit = (c: Class) => {
    setEditItem(c);
    setForm({ name: c.name, subject: c.subject, teacher: c.teacher, grade: c.grade, schedule: c.schedule });
    setShowForm(true);
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    if (editItem) {
      setClasses((prev) => prev.map((c) => c.id === editItem.id ? { ...c, ...form } : c));
    } else {
      const colors = ["from-blue-500 to-cyan-500", "from-purple-500 to-indigo-500", "from-green-500 to-emerald-500"];
      setClasses((prev) => [...prev, { id: Date.now(), ...form, students: 0, color: colors[prev.length % colors.length] }]);
    }
    setShowForm(false);
  };

  const handleDelete = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setClasses((prev) => prev.filter((c) => c.id !== deleteId));
    setDeleteId(null);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className={`${cardBg} border rounded-3xl shadow-2xl w-full max-w-md`}>
              <div className={`flex items-center justify-between p-6 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
                <h3 className={`font-semibold text-lg ${text}`}>{editItem ? "Edit Class" : "Create New Class"}</h3>
                <button onClick={() => setShowForm(false)} className={`p-1.5 rounded-lg ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}><X size={18} /></button>
              </div>
              <div className="p-6 space-y-4">
                {(["name", "subject", "teacher", "grade", "schedule"] as (keyof FormState)[]).map((field) => (
                  <div key={field}>
                    <label className={`block text-sm font-medium mb-1.5 ${text} capitalize`}>{field === "name" ? "Class Code" : field}</label>
                    {field === "grade" ? (
                      <select value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })} className={inputCls}>
                        {["Year 1", "Year 2", "Year 3", "Year 4"].map((y) => <option key={y}>{y}</option>)}
                      </select>
                    ) : (
                      <input
                        type="text"
                        value={form[field]}
                        onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                        placeholder={field === "name" ? "e.g. CS-101" : field === "schedule" ? "e.g. Mon/Wed 9:00 AM" : ""}
                        className={inputCls}
                      />
                    )}
                  </div>
                ))}
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setShowForm(false)} className={`flex-1 py-2.5 border rounded-xl text-sm font-medium ${darkMode ? "border-gray-700 text-gray-300" : "border-gray-200 text-gray-600"}`}>Cancel</button>
                  <button onClick={handleSubmit} disabled={loading} className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 flex items-center justify-center gap-2">
                    {loading ? <Loader2 size={16} className="animate-spin" /> : null}
                    {editItem ? "Save Changes" : "Create Class"}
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
              <h3 className={`font-semibold text-lg ${text} mb-2`}>Delete Class?</h3>
              <p className={`text-sm ${subtext} mb-6`}>This will remove the class and all associated data permanently.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className={`flex-1 py-2.5 border rounded-xl text-sm font-medium ${darkMode ? "border-gray-700 text-gray-300" : "border-gray-200 text-gray-600"}`}>Cancel</button>
                <button onClick={handleDelete} disabled={loading} className="flex-1 py-2.5 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700 flex items-center justify-center gap-2">
                  {loading ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />} Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold ${text}`}>Classes & Subjects</h1>
          <p className={`text-sm ${subtext}`}>Manage academic classes and subjects</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors shadow-md shadow-blue-200">
          <Plus size={16} /> Create Class
        </button>
      </div>

      {/* Search */}
      <div className={`${cardBg} border rounded-2xl p-4`}>
        <div className="relative max-w-md">
          <Search size={15} className={`absolute left-3 top-1/2 -translate-y-1/2 ${subtext}`} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search classes..."
            className={`w-full pl-9 pr-4 py-2 rounded-xl text-sm border ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-800"} focus:outline-none focus:ring-2 focus:ring-blue-500`} />
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((cls) => (
          <motion.div key={cls.id} layout className={`${cardBg} border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow`}>
            <div className={`h-2 bg-gradient-to-r ${cls.color}`} />
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cls.color} flex items-center justify-center`}>
                  <BookMarked size={18} className="text-white" />
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(cls)} className={`p-1.5 rounded-lg ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}><Edit size={14} /></button>
                  <button onClick={() => setDeleteId(cls.id)} className={`p-1.5 rounded-lg ${darkMode ? "hover:bg-red-900/30 text-red-400" : "hover:bg-red-50 text-red-500"}`}><Trash2 size={14} /></button>
                </div>
              </div>
              <div className="mb-1">
                <span className={`text-xs font-semibold ${darkMode ? "text-blue-400" : "text-blue-600"}`}>{cls.name}</span>
              </div>
              <h3 className={`font-semibold ${text} mb-2`}>{cls.subject}</h3>
              <p className={`text-sm ${subtext} mb-3`}>{cls.teacher}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Users size={13} className={subtext} />
                  <span className={`text-xs ${subtext}`}>{cls.students} students</span>
                </div>
                <span className={`px-2 py-0.5 rounded-lg text-xs ${darkMode ? "bg-gray-800 text-gray-400" : "bg-gray-100 text-gray-600"}`}>{cls.grade}</span>
              </div>
              <div className={`mt-3 pt-3 border-t text-xs ${subtext} ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
                🕒 {cls.schedule}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
