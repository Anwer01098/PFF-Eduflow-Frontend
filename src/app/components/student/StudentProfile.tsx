import { useState } from "react";
import { User, Mail, Lock, MapPin, Camera, Loader2, CheckCircle, Eye, EyeOff, BookOpen } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function StudentProfile() {
  const { darkMode } = useApp();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [activeTab, setActiveTab] = useState<"profile" | "security" | "notifications">("profile");

  const [profile, setProfile] = useState({
    firstName: "Alex",
    lastName: "Johnson",
    email: "alex.johnson@example.com",
    bio: "Computer Science student passionate about web development and AI.",
    address: "123 University Ave, San Francisco, CA",
    phone: "+1 (555) 234-5678",
    university: "Tech University",
    major: "Computer Science",
    year: "Year 2",
  });

  const [password, setPassword] = useState({ current: "", newPass: "", confirm: "" });
  const [notifications, setNotifications] = useState({
    assignmentDue: true,
    gradePosted: true,
    courseUpdates: false,
    systemAlerts: true,
  });

  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";
  const inputCls = `w-full px-3 py-2.5 border rounded-xl text-sm ${darkMode ? "bg-gray-800 border-gray-700 text-gray-200" : "bg-gray-50 border-gray-200 text-gray-800"} focus:outline-none focus:ring-2 focus:ring-blue-500`;

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button onClick={onChange} className={`relative w-11 h-6 rounded-full transition-colors ${value ? "bg-blue-600" : darkMode ? "bg-gray-700" : "bg-gray-200"}`}>
      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${value ? "translate-x-6" : "translate-x-1"}`} />
    </button>
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className={`text-2xl font-bold ${text}`}>My Profile</h1>
        <p className={`text-sm ${subtext}`}>Manage your account settings</p>
      </div>

      {/* Profile Hero */}
      <div className={`${cardBg} border rounded-3xl p-6`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              AJ
            </div>
            <button className="absolute -bottom-2 -right-2 w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-white hover:bg-blue-700 shadow-md">
              <Camera size={14} />
            </button>
          </div>
          <div className="flex-1">
            <h2 className={`text-xl font-bold ${text}`}>{profile.firstName} {profile.lastName}</h2>
            <p className={`text-sm ${subtext} mt-0.5`}>{profile.email}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-medium">Student</span>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-xs font-medium">{profile.major}</span>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-medium">{profile.year}</span>
            </div>
          </div>
          <div className={`flex flex-col gap-2 text-sm ${subtext}`}>
            <div className="flex items-center gap-2">
              <BookOpen size={14} /> 3 Enrolled Courses
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-green-500" /> Account Verified
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className={`flex gap-1 p-1 rounded-xl ${darkMode ? "bg-gray-800" : "bg-gray-100"} w-fit`}>
        {(["profile", "security", "notifications"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
              activeTab === tab ? "bg-white text-blue-700 shadow-sm" : darkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {activeTab === "profile" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={`${cardBg} border rounded-2xl p-6 space-y-4`}>
            <h3 className={`font-semibold ${text} flex items-center gap-2`}><User size={16} className="text-blue-600" /> Personal Info</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${text}`}>First Name</label>
                <input value={profile.firstName} onChange={(e) => setProfile({ ...profile, firstName: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${text}`}>Last Name</label>
                <input value={profile.lastName} onChange={(e) => setProfile({ ...profile, lastName: e.target.value })} className={inputCls} />
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${text} flex items-center gap-1`}><Mail size={14} /> Email</label>
              <input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${text}`}>Phone</label>
              <input type="tel" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${text}`}>Bio</label>
              <textarea value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} rows={3} className={`${inputCls} resize-none`} />
            </div>
          </div>

          <div className={`${cardBg} border rounded-2xl p-6 space-y-4`}>
            <h3 className={`font-semibold ${text} flex items-center gap-2`}><MapPin size={16} className="text-blue-600" /> Academic Info</h3>
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${text}`}>University</label>
              <input value={profile.university} onChange={(e) => setProfile({ ...profile, university: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${text}`}>Major</label>
              <input value={profile.major} onChange={(e) => setProfile({ ...profile, major: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${text}`}>Year of Study</label>
              <select value={profile.year} onChange={(e) => setProfile({ ...profile, year: e.target.value })} className={inputCls}>
                {["Year 1", "Year 2", "Year 3", "Year 4", "Graduate"].map((y) => <option key={y}>{y}</option>)}
              </select>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1.5 ${text}`}>Address</label>
              <input value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} className={inputCls} />
            </div>
            <button onClick={handleSave} disabled={saving}
              className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 disabled:opacity-60">
              {saving ? <Loader2 size={16} className="animate-spin" /> : saved ? <CheckCircle size={16} /> : <User size={16} />}
              {saving ? "Saving..." : saved ? "Saved!" : "Save Profile"}
            </button>
          </div>
        </div>
      )}

      {/* Security Tab */}
      {activeTab === "security" && (
        <div className={`${cardBg} border rounded-2xl p-6 max-w-md space-y-4`}>
          <h3 className={`font-semibold ${text} flex items-center gap-2`}><Lock size={16} className="text-blue-600" /> Change Password</h3>
          {[
            { label: "Current Password", key: "current", show: showCurrentPass, toggle: () => setShowCurrentPass(!showCurrentPass) },
            { label: "New Password", key: "newPass", show: showNewPass, toggle: () => setShowNewPass(!showNewPass) },
            { label: "Confirm New Password", key: "confirm", show: showNewPass, toggle: () => {} },
          ].map((f) => (
            <div key={f.key}>
              <label className={`block text-sm font-medium mb-1.5 ${text}`}>{f.label}</label>
              <div className="relative">
                <input
                  type={f.show ? "text" : "password"}
                  value={password[f.key as keyof typeof password]}
                  onChange={(e) => setPassword({ ...password, [f.key]: e.target.value })}
                  placeholder="••••••••"
                  className={`${inputCls} pr-10`}
                />
                {f.key !== "confirm" && (
                  <button onClick={f.toggle} className={`absolute right-3 top-1/2 -translate-y-1/2 ${subtext}`}>
                    {f.show ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                )}
              </div>
            </div>
          ))}
          <button onClick={handleSave} disabled={saving}
            className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700">
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Lock size={16} />}
            Update Password
          </button>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === "notifications" && (
        <div className={`${cardBg} border rounded-2xl p-6 max-w-md`}>
          <h3 className={`font-semibold ${text} mb-5`}>Notification Preferences</h3>
          <div className="space-y-4">
            {[
              { key: "assignmentDue", label: "Assignment Due Reminders", desc: "Get notified 24h before deadline" },
              { key: "gradePosted", label: "Grade Posted Alerts", desc: "When a teacher grades your submission" },
              { key: "courseUpdates", label: "Course Content Updates", desc: "When new materials are uploaded" },
              { key: "systemAlerts", label: "System Announcements", desc: "Platform news and updates" },
            ].map((n) => (
              <div key={n.key} className="flex items-center justify-between py-2">
                <div>
                  <p className={`text-sm font-medium ${text}`}>{n.label}</p>
                  <p className={`text-xs ${subtext}`}>{n.desc}</p>
                </div>
                <Toggle
                  value={notifications[n.key as keyof typeof notifications]}
                  onChange={() => setNotifications({ ...notifications, [n.key]: !notifications[n.key as keyof typeof notifications] })}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}