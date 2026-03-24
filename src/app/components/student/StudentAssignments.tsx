import { useState, useRef } from "react";
import { ClipboardList, Upload, FileText, CheckCircle, Clock, AlertTriangle, Send, X, Loader2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { motion, AnimatePresence } from "motion/react";

interface Assignment {
  id: number; title: string; course: string; dueDate: string; status: "pending" | "submitted" | "graded" | "overdue";
  description: string; grade: number | null; feedback: string;
}

const assignmentsData: Assignment[] = [
  { id: 1, title: "Hooks Exercise", course: "React Fundamentals", dueDate: "Mar 28, 2026", status: "pending", description: "Build a custom hook for form state management. Your hook should handle validation, touched state, and submission.", grade: null, feedback: "" },
  { id: 2, title: "Pandas Lab", course: "Data Science 101", dueDate: "Mar 25, 2026", status: "overdue", description: "Perform data cleaning and exploratory data analysis on the provided CSV dataset using pandas.", grade: null, feedback: "" },
  { id: 3, title: "OOP Project", course: "Python Basics", dueDate: "Mar 20, 2026", status: "graded", description: "Create a class hierarchy for a library management system with inheritance and polymorphism.", grade: 16, feedback: "Excellent use of inheritance! The polymorphism implementation was creative. Minor: add more docstrings." },
  { id: 4, title: "SQL Joins Challenge", course: "Advanced SQL", dueDate: "Apr 10, 2026", status: "pending", description: "Complete the 5 complex JOIN query exercises on the provided e-commerce database schema.", grade: null, feedback: "" },
];

const statusConfig = {
  pending: { label: "Pending", color: "bg-amber-100 text-amber-700", icon: Clock },
  submitted: { label: "Submitted", color: "bg-blue-100 text-blue-700", icon: CheckCircle },
  graded: { label: "Graded", color: "bg-green-100 text-green-700", icon: CheckCircle },
  overdue: { label: "Overdue", color: "bg-red-100 text-red-700", icon: AlertTriangle },
};

export default function StudentAssignments() {
  const { darkMode } = useApp();
  const [assignments, setAssignments] = useState(assignmentsData);
  const [selected, setSelected] = useState<Assignment | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitText, setSubmitText] = useState("");
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";

  const handleSubmit = async () => {
    if (!selected || (!submitText.trim() && !uploadedFile)) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    setAssignments((prev) => prev.map((a) => a.id === selected.id ? { ...a, status: "submitted" } : a));
    setSelected(null);
    setSubmitText("");
    setUploadedFile(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) setUploadedFile(f.name);
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) setUploadedFile(f.name);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>My Assignments</h1>
        <p className={`text-sm ${subtext}`}>Track and submit your assignments</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {(["pending", "overdue", "submitted", "graded"] as Assignment["status"][]).map((s) => {
          const count = assignments.filter((a) => a.status === s).length;
          const cfg = statusConfig[s];
          return (
            <div key={s} className={`${cardBg} border rounded-2xl p-4 flex items-center gap-3`}>
              <div className={`w-9 h-9 rounded-xl ${cfg.color} flex items-center justify-center`}>
                <cfg.icon size={16} />
              </div>
              <div>
                <div className={`text-xl font-bold ${text}`}>{count}</div>
                <div className={`text-xs ${subtext} capitalize`}>{cfg.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Assignments */}
      <div className="space-y-4">
        {assignments.map((a) => {
          const cfg = statusConfig[a.status];
          return (
            <motion.div key={a.id} layout className={`${cardBg} border rounded-2xl p-5`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className={`w-10 h-10 rounded-xl ${cfg.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <cfg.icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className={`font-semibold ${text}`}>{a.title}</h3>
                      <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${cfg.color}`}>{cfg.label}</span>
                    </div>
                    <p className={`text-sm ${subtext} mb-1`}>{a.course}</p>
                    <p className={`text-sm ${subtext} mb-2 line-clamp-2`}>{a.description}</p>
                    <p className={`text-xs ${subtext} flex items-center gap-1`}>
                      <Clock size={11} /> Due: {a.dueDate}
                    </p>
                    {a.status === "graded" && a.grade !== null && (
                      <div className="mt-3 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-medium ${text}`}>Grade:</span>
                          <span className={`font-bold ${a.grade >= 14 ? "text-green-600" : a.grade >= 10 ? "text-amber-600" : "text-red-600"}`}>
                            {a.grade}/20
                          </span>
                        </div>
                        {a.feedback && (
                          <div className={`p-3 rounded-xl ${darkMode ? "bg-gray-800" : "bg-blue-50"} text-sm`}>
                            <span className={`font-medium ${darkMode ? "text-blue-400" : "text-blue-700"}`}>Feedback: </span>
                            <span className={darkMode ? "text-gray-300" : "text-gray-700"}>{a.feedback}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                {(a.status === "pending" || a.status === "overdue") && (
                  <button
                    onClick={() => setSelected(a)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors flex-shrink-0 shadow-md shadow-blue-200"
                  >
                    <Send size={14} /> Submit
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Submit Modal */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`${cardBg} border rounded-3xl shadow-2xl w-full max-w-lg`}
            >
              <div className={`flex items-center justify-between p-6 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
                <div>
                  <h3 className={`font-semibold text-lg ${text}`}>Submit Assignment</h3>
                  <p className={`text-sm ${subtext}`}>{selected.title} · {selected.course}</p>
                </div>
                <button onClick={() => setSelected(null)} className={`p-1.5 rounded-lg ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}><X size={18} /></button>
              </div>
              <div className="p-6 space-y-4">
                {/* File Upload */}
                <div>
                  <label className={`block text-sm font-medium mb-2 ${text}`}>Upload File</label>
                  <div
                    onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileRef.current?.click()}
                    className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                      dragging ? "border-blue-500 bg-blue-50" : uploadedFile
                        ? darkMode ? "border-green-500 bg-green-900/20" : "border-green-400 bg-green-50"
                        : darkMode ? "border-gray-700 hover:border-gray-600" : "border-gray-200 hover:border-blue-300"
                    }`}
                  >
                    <input ref={fileRef} type="file" className="hidden" onChange={handleFile} />
                    {uploadedFile ? (
                      <div className="flex items-center justify-center gap-2">
                        <FileText size={20} className="text-green-600" />
                        <span className={`text-sm font-medium ${text}`}>{uploadedFile}</span>
                        <button onClick={(e) => { e.stopPropagation(); setUploadedFile(null); }} className="text-red-500 hover:text-red-700">
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload size={24} className={`mx-auto mb-2 ${subtext}`} />
                        <p className={`text-sm ${subtext}`}>Drop file or click to upload</p>
                        <p className={`text-xs ${subtext}`}>PDF, DOCX, ZIP, images</p>
                      </>
                    )}
                  </div>
                </div>

                {/* Text Submission */}
                <div>
                  <label className={`block text-sm font-medium mb-2 ${text}`}>Text Response (optional)</label>
                  <textarea
                    value={submitText}
                    onChange={(e) => setSubmitText(e.target.value)}
                    rows={4}
                    placeholder="Add notes or your text response here..."
                    className={`w-full px-3 py-2.5 border rounded-xl text-sm resize-none ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-500" : "bg-gray-50 border-gray-200 text-gray-800"} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  />
                </div>

                <div className={`flex items-center gap-2 p-3 rounded-xl ${darkMode ? "bg-amber-900/20" : "bg-amber-50"}`}>
                  <AlertTriangle size={16} className="text-amber-500 flex-shrink-0" />
                  <p className="text-xs text-amber-700 dark:text-amber-400">Due: {selected.dueDate}. Submissions after the deadline may be penalized.</p>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setSelected(null)} className={`flex-1 py-3 border rounded-xl text-sm font-medium ${darkMode ? "border-gray-700 text-gray-300" : "border-gray-200 text-gray-600"}`}>Cancel</button>
                  <button
                    onClick={handleSubmit}
                    disabled={submitting || (!submitText.trim() && !uploadedFile)}
                    className="flex-1 py-3 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                    {submitting ? "Submitting..." : "Submit Assignment"}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
