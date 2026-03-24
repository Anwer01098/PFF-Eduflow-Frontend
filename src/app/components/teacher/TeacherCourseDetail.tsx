import { useState, useRef } from "react";
import { ArrowLeft, Upload, FileText, Video, Trash2, Download, Plus, Eye, Edit, Users, Clock, Star } from "lucide-react";
import { useNavigate } from "react-router";
import { useApp } from "../../context/AppContext";
import { motion, AnimatePresence } from "motion/react";

interface Material {
  id: number; name: string; type: "pdf" | "video"; size: string; uploadedAt: string;
}

const initialMaterials: Material[] = [
  { id: 1, name: "Week 1 - Introduction to React.pdf", type: "pdf", size: "2.4 MB", uploadedAt: "Jan 12, 2026" },
  { id: 2, name: "Week 2 - Hooks Deep Dive.pdf", type: "pdf", size: "3.1 MB", uploadedAt: "Jan 19, 2026" },
  { id: 3, name: "Demo - useState vs useReducer.mp4", type: "video", size: "45.8 MB", uploadedAt: "Jan 22, 2026" },
  { id: 4, name: "Week 3 - Context API.pdf", type: "pdf", size: "1.8 MB", uploadedAt: "Jan 26, 2026" },
  { id: 5, name: "Project Walkthrough.mp4", type: "video", size: "112 MB", uploadedAt: "Feb 2, 2026" },
];

export default function TeacherCourseDetail() {
  const navigate = useNavigate();
  const { darkMode } = useApp();
  const [materials, setMaterials] = useState(initialMaterials);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<"materials" | "students" | "settings">("materials");
  const fileRef = useRef<HTMLInputElement>(null);

  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";

  const simulateUpload = async (fileName: string, fileType: "pdf" | "video") => {
    setUploading(true);
    setUploadProgress(0);
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((r) => setTimeout(r, 150));
      setUploadProgress(i);
    }
    setUploading(false);
    setMaterials((prev) => [
      ...prev,
      { id: Date.now(), name: fileName, type: fileType, size: "1.2 MB", uploadedAt: "Mar 24, 2026" },
    ]);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const f = files[0];
      const type = f.name.endsWith(".mp4") || f.name.endsWith(".mov") ? "video" : "pdf";
      await simulateUpload(f.name, type);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const type = f.name.endsWith(".mp4") || f.name.endsWith(".mov") ? "video" : "pdf";
    await simulateUpload(f.name, type);
  };

  const handleDelete = (id: number) => {
    setMaterials((prev) => prev.filter((m) => m.id !== id));
  };

  const students = [
    { name: "Alex Johnson", email: "alex@example.com", progress: 85, grade: 17, avatar: "AJ", color: "bg-blue-500" },
    { name: "Lisa Thompson", email: "lisa@example.com", progress: 60, grade: 13, avatar: "LT", color: "bg-teal-500" },
    { name: "Nadia Malik", email: "nadia@example.com", progress: 95, grade: 19, avatar: "NM", color: "bg-rose-500" },
    { name: "Marcus Wang", email: "marcus@example.com", progress: 40, grade: 9, avatar: "MW", color: "bg-green-500" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => navigate("/teacher/courses")} className={`p-2 rounded-xl ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-600"}`}>
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className={`text-2xl font-bold ${text}`}>React Fundamentals</h1>
            <span className="px-2.5 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-medium">Published</span>
          </div>
          <p className={`text-sm ${subtext}`}>Web Development · 38 students · Created Jan 10, 2026</p>
        </div>
        <div className="flex gap-2">
          <button className={`flex items-center gap-2 px-4 py-2 border rounded-xl text-sm font-medium ${darkMode ? "border-gray-700 text-gray-300 hover:bg-gray-800" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
            <Edit size={15} /> Edit
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700">
            <Eye size={15} /> Preview
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Students", value: "38", icon: Users, color: "text-blue-600 bg-blue-50" },
          { label: "Materials", value: `${materials.length}`, icon: FileText, color: "text-green-600 bg-green-50" },
          { label: "Avg. Grade", value: "14.5/20", icon: Star, color: "text-amber-600 bg-amber-50" },
          { label: "Completion", value: "72%", icon: Clock, color: "text-purple-600 bg-purple-50" },
        ].map((s) => (
          <div key={s.label} className={`${cardBg} border rounded-2xl p-4 flex items-center gap-3`}>
            <div className={`w-9 h-9 rounded-xl ${s.color} flex items-center justify-center flex-shrink-0`}>
              <s.icon size={16} />
            </div>
            <div>
              <div className={`font-bold ${text}`}>{s.value}</div>
              <div className={`text-xs ${subtext}`}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className={`flex gap-1 p-1 rounded-xl ${darkMode ? "bg-gray-800" : "bg-gray-100"} w-fit`}>
        {(["materials", "students", "settings"] as const).map((tab) => (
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

      {/* Materials Tab */}
      {activeTab === "materials" && (
        <div className="space-y-4">
          {/* Upload Zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${
              dragging
                ? "border-blue-500 bg-blue-50"
                : darkMode ? "border-gray-700 hover:border-gray-600" : "border-gray-200 hover:border-blue-300 hover:bg-blue-50/30"
            }`}
          >
            <input ref={fileRef} type="file" accept=".pdf,.mp4,.mov,.docx" className="hidden" onChange={handleFileChange} />
            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
              <Upload size={24} className="text-blue-600" />
            </div>
            <p className={`font-semibold ${text} mb-1`}>Drop files here or click to upload</p>
            <p className={`text-sm ${subtext}`}>Supports PDF, MP4, MOV, DOCX · Max 500MB</p>
          </div>

          {/* Upload Progress */}
          <AnimatePresence>
            {uploading && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className={`${cardBg} border rounded-2xl p-4`}>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-sm font-medium ${text}`}>Uploading...</span>
                  <span className={`text-sm ${subtext}`}>{uploadProgress}%</span>
                </div>
                <div className={`h-2 rounded-full ${darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
                  <motion.div
                    className="h-2 rounded-full bg-blue-600"
                    animate={{ width: `${uploadProgress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Materials List */}
          <div className={`${cardBg} border rounded-2xl overflow-hidden`}>
            <div className={`flex items-center justify-between px-5 py-4 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
              <h3 className={`font-semibold ${text}`}>Course Materials</h3>
              <span className={`text-sm ${subtext}`}>{materials.length} files</span>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {materials.map((m) => (
                <div key={m.id} className={`flex items-center gap-4 px-5 py-4 hover:${darkMode ? "bg-gray-800/50" : "bg-gray-50/50"} transition-colors`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    m.type === "pdf" ? "bg-red-100" : "bg-blue-100"
                  }`}>
                    {m.type === "pdf" ? <FileText size={18} className="text-red-600" /> : <Video size={18} className="text-blue-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${text} truncate`}>{m.name}</p>
                    <p className={`text-xs ${subtext}`}>{m.size} · {m.uploadedAt}</p>
                  </div>
                  <div className="flex gap-1">
                    <button className={`p-1.5 rounded-lg ${darkMode ? "hover:bg-gray-700 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}>
                      <Download size={15} />
                    </button>
                    <button onClick={() => handleDelete(m.id)} className={`p-1.5 rounded-lg ${darkMode ? "hover:bg-red-900/30 text-red-400" : "hover:bg-red-50 text-red-500"}`}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Students Tab */}
      {activeTab === "students" && (
        <div className={`${cardBg} border rounded-2xl overflow-hidden`}>
          <table className="w-full">
            <thead>
              <tr className={`border-b text-xs font-semibold uppercase ${darkMode ? "border-gray-800 text-gray-400 bg-gray-800/50" : "border-gray-100 text-gray-500 bg-gray-50"}`}>
                <th className="text-left px-5 py-3">Student</th>
                <th className="text-left px-5 py-3">Progress</th>
                <th className="text-left px-5 py-3">Current Grade</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.name} className={`border-b ${darkMode ? "border-gray-800" : "border-gray-50"}`}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full ${s.color} flex items-center justify-center text-white text-sm font-semibold`}>{s.avatar}</div>
                      <div>
                        <p className={`text-sm font-medium ${text}`}>{s.name}</p>
                        <p className={`text-xs ${subtext}`}>{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`flex-1 h-2 rounded-full ${darkMode ? "bg-gray-800" : "bg-gray-100"} max-w-32`}>
                        <div className="h-2 rounded-full bg-blue-500" style={{ width: `${s.progress}%` }} />
                      </div>
                      <span className={`text-xs ${subtext}`}>{s.progress}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`font-semibold ${s.grade >= 16 ? "text-green-600" : s.grade >= 10 ? "text-amber-600" : "text-red-600"}`}>
                      {s.grade}/20
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === "settings" && (
        <div className={`${cardBg} border rounded-2xl p-6 space-y-4`}>
          <h3 className={`font-semibold ${text} mb-4`}>Course Settings</h3>
          {[
            { label: "Course Title", value: "React Fundamentals" },
            { label: "Subject", value: "Web Development" },
            { label: "Enrollment Limit", value: "50" },
          ].map((f) => (
            <div key={f.label}>
              <label className={`block text-sm font-medium mb-1.5 ${text}`}>{f.label}</label>
              <input defaultValue={f.value} className={`w-full px-3 py-2.5 border rounded-xl text-sm ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-800"}`} />
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700">Save Changes</button>
            <button className="px-5 py-2.5 border border-amber-300 text-amber-600 rounded-xl text-sm font-medium hover:bg-amber-50">Archive Course</button>
          </div>
        </div>
      )}
    </div>
  );
}
