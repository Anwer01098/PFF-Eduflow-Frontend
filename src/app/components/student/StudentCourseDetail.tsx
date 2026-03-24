import { useState } from "react";
import { ArrowLeft, BookOpen, FileText, Video, Download, CheckCircle, Users, Star, Clock, Play } from "lucide-react";
import { useNavigate } from "react-router";
import { useApp } from "../../context/AppContext";
import { motion, AnimatePresence } from "motion/react";

const materials = [
  { id: 1, name: "Week 1 - Introduction to React.pdf", type: "pdf", size: "2.4 MB", duration: null, read: true },
  { id: 2, name: "Week 2 - Hooks Deep Dive.pdf", type: "pdf", size: "3.1 MB", duration: null, read: true },
  { id: 3, name: "Demo - useState vs useReducer.mp4", type: "video", size: null, duration: "18:32", read: false },
  { id: 4, name: "Week 3 - Context API.pdf", type: "pdf", size: "1.8 MB", duration: null, read: false },
  { id: 5, name: "Project Walkthrough.mp4", type: "video", size: null, duration: "34:15", read: false },
];

export default function StudentCourseDetail() {
  const navigate = useNavigate();
  const { darkMode } = useApp();
  const [enrolled, setEnrolled] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "materials" | "assignments">("overview");
  const [pdfViewing, setPdfViewing] = useState<string | null>(null);
  const [completedItems, setCompletedItems] = useState<Set<number>>(new Set([1, 2]));

  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";

  const progress = Math.round((completedItems.size / materials.length) * 100);

  const toggleComplete = (id: number) => {
    setCompletedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* PDF Viewer Modal */}
      <AnimatePresence>
        {pdfViewing && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`${cardBg} border rounded-3xl shadow-2xl w-full max-w-2xl`}
            >
              <div className={`flex items-center justify-between p-4 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
                <span className={`font-medium text-sm ${text} truncate`}>{pdfViewing}</span>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium flex items-center gap-1"><Download size={12} /> Download</button>
                  <button onClick={() => setPdfViewing(null)} className={`p-1.5 rounded-lg ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}>✕</button>
                </div>
              </div>
              <div className={`h-96 flex items-center justify-center ${darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
                <div className="text-center">
                  <FileText size={60} className={`mx-auto mb-4 ${subtext}`} />
                  <p className={`font-medium ${text}`}>PDF Viewer</p>
                  <p className={`text-sm ${subtext}`}>Inline PDF preview would appear here</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => navigate("/student/catalog")} className={`p-2 rounded-xl ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-600"}`}>
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <h1 className={`text-2xl font-bold ${text}`}>React Fundamentals</h1>
          <p className={`text-sm ${subtext}`}>By Dr. Smith · Web Development</p>
        </div>
        <button
          onClick={() => setEnrolled(!enrolled)}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-md ${
            enrolled
              ? "bg-green-100 text-green-700 hover:bg-green-200"
              : "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200"
          }`}
        >
          {enrolled ? <><CheckCircle size={16} /> Enrolled</> : <><BookOpen size={16} /> Enroll Now</>}
        </button>
      </div>

      {/* Hero Card */}
      <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-6 text-white">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Students", value: "38", icon: Users },
            { label: "Rating", value: "4.8 ⭐", icon: Star },
            { label: "Duration", value: "8 weeks", icon: Clock },
            { label: "Progress", value: `${progress}%`, icon: BookOpen },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl font-bold mb-1">{s.value}</div>
              <div className="text-blue-100 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
        <div className={`mt-4 h-2 rounded-full bg-white/20`}>
          <div className="h-2 rounded-full bg-white transition-all" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-blue-100 text-sm mt-1">{progress}% complete</p>
      </div>

      {/* Tabs */}
      <div className={`flex gap-1 p-1 rounded-xl ${darkMode ? "bg-gray-800" : "bg-gray-100"} w-fit`}>
        {(["overview", "materials", "assignments"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
              activeTab === tab
                ? "bg-white text-blue-700 shadow-sm"
                : darkMode ? "text-gray-400 hover:text-gray-200" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className={`lg:col-span-2 ${cardBg} border rounded-2xl p-6`}>
            <h3 className={`font-semibold ${text} mb-4`}>About This Course</h3>
            <p className={`${subtext} text-sm leading-relaxed mb-4`}>
              This comprehensive course takes you from React basics to advanced patterns. You'll learn
              functional components, hooks, context API, and modern state management techniques.
            </p>
            <p className={`${subtext} text-sm leading-relaxed mb-6`}>
              By the end of this course, you'll be able to build production-ready React applications with
              confidence. Each module includes hands-on projects and quizzes.
            </p>
            <h4 className={`font-semibold ${text} mb-3`}>What you'll learn</h4>
            <div className="grid grid-cols-2 gap-2">
              {["React hooks in depth", "State management patterns", "Context API", "Performance optimization", "Testing React apps", "Real-world projects"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                  <span className={`text-sm ${subtext}`}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={`${cardBg} border rounded-2xl p-6`}>
            <h3 className={`font-semibold ${text} mb-4`}>Course Info</h3>
            <div className="space-y-3">
              {[
                { label: "Instructor", value: "Dr. Smith" },
                { label: "Level", value: "Beginner" },
                { label: "Duration", value: "8 weeks" },
                { label: "Materials", value: `${materials.length} files` },
                { label: "Language", value: "English" },
                { label: "Certificate", value: "Yes" },
              ].map((item) => (
                <div key={item.label} className="flex justify-between text-sm">
                  <span className={subtext}>{item.label}</span>
                  <span className={`font-medium ${text}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Materials Tab */}
      {activeTab === "materials" && (
        <div className={`${cardBg} border rounded-2xl overflow-hidden`}>
          <div className={`px-5 py-4 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
            <h3 className={`font-semibold ${text}`}>Course Materials</h3>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {materials.map((m) => (
              <div key={m.id} className={`flex items-center gap-4 px-5 py-4 transition-colors ${darkMode ? "hover:bg-gray-800/40" : "hover:bg-gray-50/50"}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  m.type === "pdf" ? "bg-red-100" : "bg-blue-100"
                }`}>
                  {m.type === "pdf" ? <FileText size={18} className="text-red-600" /> : <Video size={18} className="text-blue-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${text} truncate`}>{m.name}</p>
                  <p className={`text-xs ${subtext}`}>{m.size || m.duration}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleComplete(m.id)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      completedItems.has(m.id)
                        ? "text-green-600"
                        : darkMode ? "text-gray-600 hover:text-gray-400" : "text-gray-300 hover:text-gray-400"
                    }`}
                  >
                    <CheckCircle size={18} />
                  </button>
                  {m.type === "pdf" ? (
                    <button
                      onClick={() => setPdfViewing(m.name)}
                      className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700"
                    >
                      View PDF
                    </button>
                  ) : (
                    <button className="px-3 py-1.5 bg-purple-600 text-white rounded-lg text-xs font-medium hover:bg-purple-700 flex items-center gap-1">
                      <Play size={12} /> Watch
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Assignments Tab */}
      {activeTab === "assignments" && (
        <div className="space-y-4">
          {[
            { name: "Hooks Exercise", due: "Mar 28, 2026", status: "pending", desc: "Build a custom hook for form state management." },
            { name: "State Management Quiz", due: "Apr 5, 2026", status: "not_started", desc: "Quiz covering Redux vs Context API patterns." },
          ].map((a, i) => (
            <div key={i} className={`${cardBg} border rounded-2xl p-5`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className={`font-semibold ${text} mb-1`}>{a.name}</h3>
                  <p className={`text-sm ${subtext} mb-2`}>{a.desc}</p>
                  <p className={`text-xs ${subtext}`}>Due: {a.due}</p>
                </div>
                <button
                  onClick={() => navigate("/student/assignments")}
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 flex-shrink-0"
                >
                  Submit
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
