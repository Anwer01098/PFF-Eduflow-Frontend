import { useState } from "react";
import { CheckCircle, XCircle, Clock, AlertCircle, Loader2, X, User, Mail, BookOpen, Calendar } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { motion, AnimatePresence } from "motion/react";

interface Teacher {
  id: number;
  name: string;
  email: string;
  subject: string;
  appliedOn: string;
  avatar: string;
  color: string;
  qualifications: string;
  bio: string;
}

const pendingTeachers: Teacher[] = [
  { id: 1, name: "Prof. James Park", email: "james.park@example.com", subject: "Computer Science", appliedOn: "Mar 1, 2026", avatar: "JP", color: "bg-orange-500", qualifications: "PhD in CS, MIT", bio: "10+ years teaching algorithms and data structures at university level." },
  { id: 2, name: "Dr. Aisha Patel", email: "aisha.p@example.com", subject: "Mathematics", appliedOn: "Mar 3, 2026", avatar: "AP", color: "bg-indigo-500", qualifications: "PhD Mathematics, Stanford", bio: "Specialized in applied mathematics and statistics, published 15+ research papers." },
  { id: 3, name: "Michael Torres", email: "m.torres@example.com", subject: "Digital Marketing", appliedOn: "Mar 5, 2026", avatar: "MT", color: "bg-teal-500", qualifications: "MBA, Digital Marketing Cert.", bio: "Former Google marketing lead with 8 years of industry experience." },
];

const approvedTeachers: Teacher[] = [
  { id: 4, name: "Dr. Sarah Lee", email: "sarah.lee@example.com", subject: "Physics", appliedOn: "Feb 10, 2026", avatar: "SL", color: "bg-purple-500", qualifications: "PhD Physics, Harvard", bio: "Expert in quantum mechanics and modern physics." },
  { id: 5, name: "Prof. Carlos Rivera", email: "c.rivera@example.com", subject: "History", appliedOn: "Jan 22, 2026", avatar: "CR", color: "bg-green-500", qualifications: "MA History, Oxford", bio: "Specializes in Latin American and world history." },
];

export default function AdminTeacherApproval() {
  const { darkMode } = useApp();
  const [pending, setPending] = useState(pendingTeachers);
  const [approved, setApproved] = useState(approvedTeachers);
  const [modal, setModal] = useState<{ teacher: Teacher | null; action: "approve" | "reject" | null }>({ teacher: null, action: null });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";

  const showToast = (msg: string, type: "success" | "error") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAction = async () => {
    if (!modal.teacher || !modal.action) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    if (modal.action === "approve") {
      setApproved((prev) => [...prev, modal.teacher!]);
      showToast(`${modal.teacher.name} has been approved!`, "success");
    } else {
      showToast(`${modal.teacher.name} application rejected.`, "error");
    }
    setPending((prev) => prev.filter((t) => t.id !== modal.teacher!.id));
    setModal({ teacher: null, action: null });
  };

  return (
    <div className="p-6 space-y-6 relative">
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-2xl shadow-xl text-white text-sm font-medium ${
              toast.type === "success" ? "bg-green-600" : "bg-red-600"
            }`}
          >
            {toast.type === "success" ? <CheckCircle size={16} /> : <XCircle size={16} />}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal */}
      <AnimatePresence>
        {modal.action && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`${cardBg} border rounded-3xl shadow-2xl w-full max-w-md`}
            >
              <div className={`flex items-center justify-between p-6 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
                <h3 className={`font-semibold text-lg ${text}`}>
                  {modal.action === "approve" ? "Approve Teacher" : "Reject Application"}
                </h3>
                <button onClick={() => setModal({ teacher: null, action: null })} className={`p-1.5 rounded-lg ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}>
                  <X size={18} />
                </button>
              </div>
              {modal.teacher && (
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-14 h-14 rounded-2xl ${modal.teacher.color} flex items-center justify-center text-white text-xl font-bold`}>
                      {modal.teacher.avatar}
                    </div>
                    <div>
                      <p className={`font-semibold text-lg ${text}`}>{modal.teacher.name}</p>
                      <p className={`text-sm ${subtext}`}>{modal.teacher.email}</p>
                    </div>
                  </div>
                  <div className={`space-y-3 mb-6 p-4 rounded-2xl ${darkMode ? "bg-gray-800" : "bg-gray-50"}`}>
                    <div className="flex items-center gap-2">
                      <BookOpen size={14} className={subtext} />
                      <span className={`text-sm ${subtext}`}>Subject: <span className={`font-medium ${text}`}>{modal.teacher.subject}</span></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User size={14} className={subtext} />
                      <span className={`text-sm ${subtext}`}>{modal.teacher.qualifications}</span>
                    </div>
                    <p className={`text-sm ${subtext}`}>{modal.teacher.bio}</p>
                  </div>
                  {modal.action === "reject" && (
                    <div className="mb-4">
                      <label className={`block text-sm font-medium mb-1.5 ${text}`}>Reason for rejection (optional)</label>
                      <textarea
                        rows={3}
                        placeholder="Provide feedback to the applicant..."
                        className={`w-full px-3 py-2 border rounded-xl text-sm resize-none ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-800"}`}
                      />
                    </div>
                  )}
                  <div className="flex gap-3">
                    <button
                      onClick={() => setModal({ teacher: null, action: null })}
                      className={`flex-1 py-2.5 border rounded-xl text-sm font-medium ${darkMode ? "border-gray-700 text-gray-300" : "border-gray-200 text-gray-600"}`}
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleAction}
                      disabled={loading}
                      className={`flex-1 py-2.5 rounded-xl text-sm font-medium text-white flex items-center justify-center gap-2 ${
                        modal.action === "approve" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"
                      }`}
                    >
                      {loading ? <Loader2 size={16} className="animate-spin" /> : modal.action === "approve" ? <CheckCircle size={16} /> : <XCircle size={16} />}
                      {modal.action === "approve" ? "Approve" : "Reject"}
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>Teacher Approvals</h1>
        <p className={`text-sm ${subtext}`}>Review and approve teacher applications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Pending", value: pending.length, color: "bg-amber-100 text-amber-700", icon: Clock },
          { label: "Approved", value: approved.length, color: "bg-green-100 text-green-700", icon: CheckCircle },
          { label: "Total", value: pending.length + approved.length, color: "bg-blue-100 text-blue-700", icon: User },
        ].map((s) => (
          <div key={s.label} className={`${cardBg} border rounded-2xl p-4 flex items-center gap-3`}>
            <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center`}>
              <s.icon size={18} />
            </div>
            <div>
              <div className={`text-2xl font-bold ${text}`}>{s.value}</div>
              <div className={`text-xs ${subtext}`}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Pending Applications */}
      <div>
        <h2 className={`font-semibold mb-3 ${text} flex items-center gap-2`}>
          <Clock size={16} className="text-amber-500" />
          Pending Applications
          {pending.length > 0 && (
            <span className="px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs">{pending.length}</span>
          )}
        </h2>
        {pending.length === 0 ? (
          <div className={`${cardBg} border rounded-2xl p-12 text-center`}>
            <CheckCircle size={36} className="text-green-400 mx-auto mb-3" />
            <p className={`font-medium ${text}`}>All applications reviewed!</p>
            <p className={`text-sm ${subtext}`}>No pending teacher applications.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pending.map((teacher) => (
              <motion.div
                key={teacher.id}
                layout
                className={`${cardBg} border rounded-2xl p-5`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl ${teacher.color} flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}>
                      {teacher.avatar}
                    </div>
                    <div>
                      <p className={`font-semibold ${text}`}>{teacher.name}</p>
                      <p className={`text-sm ${subtext}`}>{teacher.email}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-lg text-xs">{teacher.subject}</span>
                        <span className={`text-xs ${subtext} flex items-center gap-1`}><Calendar size={11} /> {teacher.appliedOn}</span>
                      </div>
                      <p className={`text-sm ${subtext} mt-2 max-w-md`}>{teacher.bio}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      onClick={() => setModal({ teacher, action: "reject" })}
                      className="flex items-center gap-1.5 px-4 py-2 border-2 border-red-200 text-red-600 rounded-xl text-sm font-medium hover:bg-red-50 transition-colors"
                    >
                      <XCircle size={15} /> Reject
                    </button>
                    <button
                      onClick={() => setModal({ teacher, action: "approve" })}
                      className="flex items-center gap-1.5 px-4 py-2 bg-green-600 text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors shadow-md shadow-green-200"
                    >
                      <CheckCircle size={15} /> Approve
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Approved Teachers */}
      <div>
        <h2 className={`font-semibold mb-3 ${text} flex items-center gap-2`}>
          <CheckCircle size={16} className="text-green-500" />
          Approved Teachers
        </h2>
        <div className={`${cardBg} border rounded-2xl overflow-hidden`}>
          <table className="w-full">
            <thead>
              <tr className={`border-b text-xs font-semibold uppercase tracking-wider ${darkMode ? "border-gray-800 text-gray-400 bg-gray-800/50" : "border-gray-100 text-gray-500 bg-gray-50/50"}`}>
                <th className="text-left px-5 py-3.5">Teacher</th>
                <th className="text-left px-5 py-3.5">Subject</th>
                <th className="text-left px-5 py-3.5">Approved</th>
                <th className="text-left px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody>
              {approved.map((teacher) => (
                <tr key={teacher.id} className={`border-b transition-colors ${darkMode ? "border-gray-800 hover:bg-gray-800/50" : "border-gray-50 hover:bg-gray-50/50"}`}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full ${teacher.color} flex items-center justify-center text-white text-sm font-semibold`}>{teacher.avatar}</div>
                      <div>
                        <p className={`text-sm font-medium ${text}`}>{teacher.name}</p>
                        <p className={`text-xs ${subtext}`}>{teacher.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className={`px-5 py-4 text-sm ${subtext}`}>{teacher.subject}</td>
                  <td className={`px-5 py-4 text-sm ${subtext}`}>{teacher.appliedOn}</td>
                  <td className="px-5 py-4">
                    <span className="px-2.5 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-medium">Active</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
