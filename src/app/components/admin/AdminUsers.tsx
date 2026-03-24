import { useState } from "react";
import {
  Search, Plus, Filter, MoreHorizontal, Trash2, Edit, Ban, CheckCircle,
  ChevronLeft, ChevronRight, X, AlertCircle, Loader2
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { motion, AnimatePresence } from "motion/react";

type Role = "admin" | "teacher" | "student";
type Status = "active" | "blocked" | "pending";

interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  status: Status;
  joined: string;
  courses: number;
  avatar: string;
  color: string;
}

const usersData: User[] = [
  { id: 1, name: "Alex Johnson", email: "alex@example.com", role: "student", status: "active", joined: "Jan 15, 2026", courses: 4, avatar: "AJ", color: "bg-blue-500" },
  { id: 2, name: "Dr. Sarah Lee", email: "sarah@example.com", role: "teacher", status: "active", joined: "Dec 10, 2025", courses: 6, avatar: "SL", color: "bg-purple-500" },
  { id: 3, name: "Marcus Wang", email: "marcus@example.com", role: "student", status: "active", joined: "Feb 3, 2026", courses: 2, avatar: "MW", color: "bg-green-500" },
  { id: 4, name: "Emily Chen", email: "emily@example.com", role: "student", status: "blocked", joined: "Nov 22, 2025", courses: 1, avatar: "EC", color: "bg-pink-500" },
  { id: 5, name: "Prof. James Park", email: "james@example.com", role: "teacher", status: "pending", joined: "Mar 1, 2026", courses: 0, avatar: "JP", color: "bg-orange-500" },
  { id: 6, name: "Lisa Thompson", email: "lisa@example.com", role: "student", status: "active", joined: "Jan 28, 2026", courses: 3, avatar: "LT", color: "bg-teal-500" },
  { id: 7, name: "Robert Davis", email: "robert@example.com", role: "admin", status: "active", joined: "Sep 1, 2025", courses: 0, avatar: "RD", color: "bg-gray-500" },
  { id: 8, name: "Nadia Malik", email: "nadia@example.com", role: "student", status: "active", joined: "Feb 18, 2026", courses: 5, avatar: "NM", color: "bg-rose-500" },
];

const roleColors: Record<Role, string> = {
  admin: "bg-purple-100 text-purple-700",
  teacher: "bg-blue-100 text-blue-700",
  student: "bg-green-100 text-green-700",
};

const statusColors: Record<Status, string> = {
  active: "bg-green-100 text-green-700",
  blocked: "bg-red-100 text-red-700",
  pending: "bg-amber-100 text-amber-700",
};

interface ModalProps {
  user: User | null;
  mode: "edit" | "delete" | "create" | null;
  onClose: () => void;
  darkMode: boolean;
}

function UserModal({ user, mode, onClose, darkMode }: ModalProps) {
  const [loading, setLoading] = useState(false);
  const bg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";

  if (!mode) return null;

  const handleAction = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className={`${bg} border rounded-3xl shadow-2xl w-full max-w-md`}
      >
        <div className={`flex items-center justify-between p-6 border-b ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
          <h3 className={`font-semibold text-lg ${text}`}>
            {mode === "delete" ? "Delete User" : mode === "create" ? "Create User" : "Edit User"}
          </h3>
          <button onClick={onClose} className={`p-1.5 rounded-lg ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}>
            <X size={18} />
          </button>
        </div>
        <div className="p-6">
          {mode === "delete" ? (
            <div className="text-center">
              <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Trash2 size={24} className="text-red-600" />
              </div>
              <p className={`${text} font-medium mb-2`}>Delete {user?.name}?</p>
              <p className="text-gray-500 text-sm mb-6">This action cannot be undone. All their data will be permanently removed.</p>
              <div className="flex gap-3">
                <button onClick={onClose} className={`flex-1 py-2.5 border rounded-xl text-sm font-medium ${darkMode ? "border-gray-700 text-gray-300" : "border-gray-200 text-gray-600"}`}>Cancel</button>
                <button onClick={handleAction} disabled={loading} className="flex-1 py-2.5 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700 flex items-center justify-center gap-2">
                  {loading ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                  Delete
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {["Full Name", "Email", "Role", "Status"].map((field) => (
                <div key={field}>
                  <label className={`block text-sm font-medium mb-1.5 ${text}`}>{field}</label>
                  {field === "Role" || field === "Status" ? (
                    <select className={`w-full px-3 py-2.5 border rounded-xl text-sm ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-800"}`}>
                      {field === "Role" ? (
                        <>
                          <option>student</option>
                          <option>teacher</option>
                          <option>admin</option>
                        </>
                      ) : (
                        <>
                          <option>active</option>
                          <option>blocked</option>
                          <option>pending</option>
                        </>
                      )}
                    </select>
                  ) : (
                    <input
                      type={field === "Email" ? "email" : "text"}
                      defaultValue={mode === "edit" ? (field === "Full Name" ? user?.name : user?.email) : ""}
                      placeholder={field === "Full Name" ? "John Doe" : "john@example.com"}
                      className={`w-full px-3 py-2.5 border rounded-xl text-sm ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-800"}`}
                    />
                  )}
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                <button onClick={onClose} className={`flex-1 py-2.5 border rounded-xl text-sm font-medium ${darkMode ? "border-gray-700 text-gray-300" : "border-gray-200 text-gray-600"}`}>Cancel</button>
                <button onClick={handleAction} disabled={loading} className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 flex items-center justify-center gap-2">
                  {loading ? <Loader2 size={16} className="animate-spin" /> : null}
                  {mode === "create" ? "Create User" : "Save Changes"}
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function AdminUsers() {
  const { darkMode } = useApp();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [modal, setModal] = useState<{ user: User | null; mode: "edit" | "delete" | "create" | null }>({ user: null, mode: null });
  const [menuOpen, setMenuOpen] = useState<number | null>(null);

  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";

  const filtered = usersData.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "all" || u.role === roleFilter;
    const matchStatus = statusFilter === "all" || u.status === statusFilter;
    return matchSearch && matchRole && matchStatus;
  });

  return (
    <div className="p-6 space-y-6">
      <AnimatePresence>
        {modal.mode && (
          <UserModal user={modal.user} mode={modal.mode} onClose={() => setModal({ user: null, mode: null })} darkMode={darkMode} />
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold ${text}`}>User Management</h1>
          <p className={`text-sm ${subtext}`}>Manage all platform users</p>
        </div>
        <button
          onClick={() => setModal({ user: null, mode: "create" })}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors shadow-md shadow-blue-200"
        >
          <Plus size={16} />
          Create User
        </button>
      </div>

      {/* Filters */}
      <div className={`${cardBg} border rounded-2xl p-4 flex flex-wrap gap-4`}>
        <div className="relative flex-1 min-w-48">
          <Search size={15} className={`absolute left-3 top-1/2 -translate-y-1/2 ${subtext}`} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className={`w-full pl-9 pr-4 py-2 rounded-xl text-sm border ${
              darkMode ? "bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-500" : "bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400"
            } focus:outline-none focus:ring-2 focus:ring-blue-500`}
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className={`px-3 py-2 rounded-xl text-sm border ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-700"} focus:outline-none`}
        >
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className={`px-3 py-2 rounded-xl text-sm border ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-700"} focus:outline-none`}
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* Table */}
      <div className={`${cardBg} border rounded-2xl overflow-hidden`}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b text-xs font-semibold uppercase tracking-wider ${
                darkMode ? "border-gray-800 text-gray-400 bg-gray-800/50" : "border-gray-100 text-gray-500 bg-gray-50/50"
              }`}>
                <th className="text-left px-5 py-3.5">User</th>
                <th className="text-left px-5 py-3.5">Role</th>
                <th className="text-left px-5 py-3.5">Status</th>
                <th className="text-left px-5 py-3.5">Courses</th>
                <th className="text-left px-5 py-3.5">Joined</th>
                <th className="text-right px-5 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <AlertCircle size={32} className={`mx-auto mb-2 ${subtext}`} />
                    <p className={subtext}>No users found</p>
                  </td>
                </tr>
              ) : (
                filtered.map((user) => (
                  <tr
                    key={user.id}
                    className={`transition-colors ${darkMode ? "hover:bg-gray-800/50" : "hover:bg-gray-50/50"}`}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full ${user.color} flex items-center justify-center text-white text-sm font-semibold flex-shrink-0`}>
                          {user.avatar}
                        </div>
                        <div>
                          <p className={`text-sm font-medium ${text}`}>{user.name}</p>
                          <p className={`text-xs ${subtext}`}>{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${roleColors[user.role]}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${statusColors[user.status]}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className={`px-5 py-4 text-sm ${text}`}>{user.courses}</td>
                    <td className={`px-5 py-4 text-sm ${subtext}`}>{user.joined}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setModal({ user, mode: "edit" })}
                          className={`p-1.5 rounded-lg transition-colors ${darkMode ? "hover:bg-gray-700 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}
                        >
                          <Edit size={15} />
                        </button>
                        <button
                          className={`p-1.5 rounded-lg transition-colors ${
                            user.status === "blocked"
                              ? darkMode ? "hover:bg-green-900/30 text-green-400" : "hover:bg-green-50 text-green-600"
                              : darkMode ? "hover:bg-amber-900/30 text-amber-400" : "hover:bg-amber-50 text-amber-600"
                          }`}
                        >
                          {user.status === "blocked" ? <CheckCircle size={15} /> : <Ban size={15} />}
                        </button>
                        <button
                          onClick={() => setModal({ user, mode: "delete" })}
                          className={`p-1.5 rounded-lg transition-colors ${darkMode ? "hover:bg-red-900/30 text-red-400" : "hover:bg-red-50 text-red-500"}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className={`flex items-center justify-between px-5 py-4 border-t ${darkMode ? "border-gray-800" : "border-gray-100"}`}>
          <p className={`text-sm ${subtext}`}>Showing {filtered.length} of {usersData.length} users</p>
          <div className="flex items-center gap-2">
            <button className={`p-1.5 rounded-lg border ${darkMode ? "border-gray-700 text-gray-400 hover:bg-gray-800" : "border-gray-200 text-gray-500 hover:bg-gray-50"}`}>
              <ChevronLeft size={16} />
            </button>
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                className={`w-8 h-8 rounded-lg text-sm font-medium ${
                  p === 1
                    ? "bg-blue-600 text-white"
                    : darkMode ? "text-gray-400 hover:bg-gray-800" : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {p}
              </button>
            ))}
            <button className={`p-1.5 rounded-lg border ${darkMode ? "border-gray-700 text-gray-400 hover:bg-gray-800" : "border-gray-200 text-gray-500 hover:bg-gray-50"}`}>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
