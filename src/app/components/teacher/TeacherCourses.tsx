import { useState } from "react";
import { Plus, Search, BookOpen, Users, Eye, Edit, Trash2, MoreVertical, Archive, Globe, FileText, X, Loader2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";

type CourseStatus = "published" | "draft" | "archived";

interface Course {
  id: number; title: string; subject: string; students: number; status: CourseStatus;
  materials: number; created: string; rating: number; color: string; desc: string;
}

const coursesData: Course[] = [
  { id: 1, title: "React Fundamentals", subject: "Web Dev", students: 38, status: "published", materials: 12, created: "Jan 10, 2026", rating: 4.8, color: "from-blue-500 to-cyan-500", desc: "Learn React hooks, state management, and component patterns." },
  { id: 2, title: "Data Science 101", subject: "Data Science", students: 29, status: "published", materials: 8, created: "Dec 5, 2025", rating: 4.6, color: "from-purple-500 to-indigo-500", desc: "Introduction to data analysis with Python and pandas." },
  { id: 3, title: "Python Basics", subject: "Programming", students: 52, status: "published", materials: 15, created: "Nov 1, 2025", rating: 4.9, color: "from-green-500 to-emerald-500", desc: "Complete beginner guide to Python programming." },
  { id: 4, title: "Advanced SQL", subject: "Database", students: 0, status: "draft", materials: 4, created: "Mar 10, 2026", rating: 0, color: "from-amber-500 to-orange-500", desc: "Advanced database queries, joins, and optimization." },
  { id: 5, title: "Machine Learning Intro", subject: "AI/ML", students: 18, status: "archived", materials: 10, created: "Sep 15, 2025", rating: 4.5, color: "from-rose-500 to-pink-500", desc: "Basics of ML algorithms and their applications." },
];

const statusConfig: Record<CourseStatus, { label: string; color: string; icon: React.ElementType }> = {
  published: { label: "Published", color: "bg-green-100 text-green-700", icon: Globe },
  draft: { label: "Draft", color: "bg-gray-100 text-gray-600", icon: FileText },
  archived: { label: "Archived", color: "bg-amber-100 text-amber-700", icon: Archive },
};

export default function TeacherCourses() {
  const { darkMode } = useApp();
  const navigate = useNavigate();
  const [courses, setCourses] = useState(coursesData);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showCreate, setShowCreate] = useState(false);
  const [menuId, setMenuId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title: "", subject: "", desc: "", status: "draft" });

  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";

  const filtered = courses.filter((c) => {
    const ms = c.title.toLowerCase().includes(search.toLowerCase()) || c.subject.toLowerCase().includes(search.toLowerCase());
    const mf = statusFilter === "all" || c.status === statusFilter;
    return ms && mf;
  });

  const handleCreate = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    const colors = ["from-blue-500 to-cyan-500", "from-purple-500 to-indigo-500", "from-teal-500 to-emerald-500"];
    setCourses((prev) => [...prev, {
      id: Date.now(), title: form.title, subject: form.subject, desc: form.desc,
      students: 0, status: form.status as CourseStatus, materials: 0,
      created: "Mar 24, 2026", rating: 0, color: colors[prev.length % colors.length]
    }]);
    setShowCreate(false);
    setForm({ title: "", subject: "", desc: "", status: "draft" });
  };

  const handleDelete = (id: number) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
    setMenuId(null);
  };

  const inputCls = `w-full px-3 py-2.5 border rounded-xl text-sm ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-800"} focus:outline-none focus:ring-2 focus:ring-blue-500`;

  return (
    <div className="p-6 space-y-6">
      {/* Create Modal */}
      <AnimatePresence>
        {showCreate && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className={`${cardBg} border rounded-3xl shadow-2xl w-full max-w-lg`}>
              <div className={`flex items-center justify-between p-6 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
                <h3 className={`font-semibold text-lg ${text}`}>Create New Course</h3>
                <button onClick={() => setShowCreate(false)} className={`p-1.5 rounded-lg ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}><X size={18} /></button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text}`}>Course Title</label>
                  <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Advanced React Patterns" className={inputCls} />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text}`}>Subject / Category</label>
                  <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="e.g. Web Development" className={inputCls} />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text}`}>Description</label>
                  <textarea value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} rows={3} placeholder="Brief course description..." className={`${inputCls} resize-none`} />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${text}`}>Initial Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={inputCls}>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setShowCreate(false)} className={`flex-1 py-2.5 border rounded-xl text-sm font-medium ${darkMode ? "border-gray-700 text-gray-300" : "border-gray-200 text-gray-600"}`}>Cancel</button>
                  <button onClick={handleCreate} disabled={loading || !form.title} className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 flex items-center justify-center gap-2 disabled:opacity-60">
                    {loading ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />} Create Course
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold ${text}`}>My Courses</h1>
          <p className={`text-sm ${subtext}`}>Manage and organize your course catalog</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors shadow-md shadow-blue-200">
          <Plus size={16} /> New Course
        </button>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-3 gap-4">
        {(["published", "draft", "archived"] as CourseStatus[]).map((s) => {
          const count = courses.filter((c) => c.status === s).length;
          const cfg = statusConfig[s];
          return (
            <button
              key={s}
              onClick={() => setStatusFilter(statusFilter === s ? "all" : s)}
              className={`${cardBg} border rounded-2xl p-4 flex items-center gap-3 transition-all hover:shadow-md ${statusFilter === s ? "ring-2 ring-blue-500" : ""}`}
            >
              <div className={`w-9 h-9 rounded-xl ${cfg.color} flex items-center justify-center`}>
                <cfg.icon size={16} />
              </div>
              <div className="text-left">
                <div className={`text-xl font-bold ${text}`}>{count}</div>
                <div className={`text-xs ${subtext}`}>{cfg.label}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className={`${cardBg} border rounded-2xl p-4 flex gap-4`}>
        <div className="relative flex-1">
          <Search size={15} className={`absolute left-3 top-1/2 -translate-y-1/2 ${subtext}`} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search courses..."
            className={`w-full pl-9 pr-4 py-2 rounded-xl text-sm border ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-800"} focus:outline-none`} />
        </div>
      </div>

      {/* Course Cards */}
      {filtered.length === 0 ? (
        <div className={`${cardBg} border rounded-2xl p-16 text-center`}>
          <BookOpen size={40} className={`mx-auto mb-3 ${subtext}`} />
          <p className={`font-medium ${text}`}>No courses found</p>
          <p className={`text-sm ${subtext}`}>Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((course) => {
            const cfg = statusConfig[course.status];
            return (
              <motion.div key={course.id} layout className={`${cardBg} border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
                <div className={`h-28 bg-gradient-to-br ${course.color} flex items-center justify-center relative`}>
                  <BookOpen size={40} className="text-white/30" />
                  <div className="absolute top-3 right-3">
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${cfg.color} bg-white/90`}>{cfg.label}</span>
                  </div>
                  <div className="absolute top-3 left-3 relative">
                    <button
                      onClick={() => setMenuId(menuId === course.id ? null : course.id)}
                      className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors"
                    >
                      <MoreVertical size={15} />
                    </button>
                    {menuId === course.id && (
                      <div className={`absolute top-8 left-0 w-36 rounded-xl shadow-xl border overflow-hidden z-10 ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"}`}>
                        <button onClick={() => { navigate("/teacher/courses/1"); setMenuId(null); }} className={`w-full flex items-center gap-2 px-3 py-2 text-xs ${darkMode ? "text-gray-300 hover:bg-gray-700" : "text-gray-700 hover:bg-gray-50"}`}><Eye size={13} /> View Details</button>
                        <button className={`w-full flex items-center gap-2 px-3 py-2 text-xs ${darkMode ? "text-gray-300 hover:bg-gray-700" : "text-gray-700 hover:bg-gray-50"}`}><Edit size={13} /> Edit Course</button>
                        <button onClick={() => handleDelete(course.id)} className={`w-full flex items-center gap-2 px-3 py-2 text-xs ${darkMode ? "text-red-400 hover:bg-gray-700" : "text-red-600 hover:bg-red-50"}`}><Trash2 size={13} /> Delete</button>
                      </div>
                    )}
                  </div>
                </div>
                <div className="p-5">
                  <div className="mb-1">
                    <span className={`text-xs font-medium ${subtext}`}>{course.subject}</span>
                  </div>
                  <h3 className={`font-semibold ${text} mb-2`}>{course.title}</h3>
                  <p className={`text-sm ${subtext} mb-4 line-clamp-2`}>{course.desc}</p>
                  <div className={`flex items-center justify-between text-xs ${subtext} pt-3 border-t ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
                    <span className="flex items-center gap-1"><Users size={12} /> {course.students} students</span>
                    <span className="flex items-center gap-1"><FileText size={12} /> {course.materials} materials</span>
                    {course.rating > 0 && <span>⭐ {course.rating}</span>}
                  </div>
                  <button
                    onClick={() => navigate("/teacher/courses/1")}
                    className="w-full mt-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    Manage Course
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
