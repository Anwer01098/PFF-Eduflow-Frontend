import { useState } from "react";
import { Settings, Bell, Shield, Globe, Moon, Sun, Save, Loader2, CheckCircle } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function AdminSettings() {
  const { darkMode, toggleDarkMode } = useApp();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({
    siteName: "EduFlow",
    siteUrl: "https://eduflow.example.com",
    supportEmail: "support@eduflow.com",
    maxStudents: "500",
    autoApprove: false,
    emailNotifications: true,
    submissionAlerts: true,
    weeklyReports: true,
    twoFactor: false,
    passwordMinLength: "8",
    sessionTimeout: "30",
    language: "English",
    timezone: "UTC+0",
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
    <button
      onClick={onChange}
      className={`relative w-11 h-6 rounded-full transition-colors ${value ? "bg-blue-600" : darkMode ? "bg-gray-700" : "bg-gray-200"}`}
    >
      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${value ? "translate-x-6" : "translate-x-1"}`} />
    </button>
  );

  const Section = ({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) => (
    <div className={`${cardBg} border rounded-2xl p-6`}>
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-8 h-8 rounded-xl bg-blue-100 flex items-center justify-center">
          <Icon size={16} className="text-blue-600" />
        </div>
        <h3 className={`font-semibold ${text}`}>{title}</h3>
      </div>
      {children}
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold ${text}`}>Settings</h1>
          <p className={`text-sm ${subtext}`}>Manage platform configuration</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors shadow-md shadow-blue-200 disabled:opacity-70"
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : saved ? <CheckCircle size={16} /> : <Save size={16} />}
          {saving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General */}
        <Section title="General Settings" icon={Settings}>
          <div className="space-y-4">
            {[
              { label: "Platform Name", key: "siteName", type: "text" },
              { label: "Site URL", key: "siteUrl", type: "text" },
              { label: "Support Email", key: "supportEmail", type: "email" },
              { label: "Max Students Per Course", key: "maxStudents", type: "number" },
            ].map((field) => (
              <div key={field.key}>
                <label className={`block text-sm font-medium mb-1.5 ${text}`}>{field.label}</label>
                <input
                  type={field.type}
                  value={settings[field.key as keyof typeof settings] as string}
                  onChange={(e) => setSettings({ ...settings, [field.key]: e.target.value })}
                  className={inputCls}
                />
              </div>
            ))}
            <div className="flex items-center justify-between py-2">
              <div>
                <p className={`text-sm font-medium ${text}`}>Auto-approve Students</p>
                <p className={`text-xs ${subtext}`}>Skip approval for student registrations</p>
              </div>
              <Toggle value={settings.autoApprove} onChange={() => setSettings({ ...settings, autoApprove: !settings.autoApprove })} />
            </div>
          </div>
        </Section>

        {/* Notifications */}
        <Section title="Notifications" icon={Bell}>
          <div className="space-y-4">
            {[
              { key: "emailNotifications", label: "Email Notifications", desc: "Receive system email alerts" },
              { key: "submissionAlerts", label: "Submission Alerts", desc: "Notify on new submissions" },
              { key: "weeklyReports", label: "Weekly Reports", desc: "Get weekly platform reports" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between py-2">
                <div>
                  <p className={`text-sm font-medium ${text}`}>{item.label}</p>
                  <p className={`text-xs ${subtext}`}>{item.desc}</p>
                </div>
                <Toggle
                  value={settings[item.key as keyof typeof settings] as boolean}
                  onChange={() => setSettings({ ...settings, [item.key]: !settings[item.key as keyof typeof settings] })}
                />
              </div>
            ))}
          </div>
        </Section>

        {/* Security */}
        <Section title="Security" icon={Shield}>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div>
                <p className={`text-sm font-medium ${text}`}>Two-Factor Authentication</p>
                <p className={`text-xs ${subtext}`}>Require 2FA for admin accounts</p>
              </div>
              <Toggle value={settings.twoFactor} onChange={() => setSettings({ ...settings, twoFactor: !settings.twoFactor })} />
            </div>
            {[
              { label: "Minimum Password Length", key: "passwordMinLength", type: "number" },
              { label: "Session Timeout (minutes)", key: "sessionTimeout", type: "number" },
            ].map((field) => (
              <div key={field.key}>
                <label className={`block text-sm font-medium mb-1.5 ${text}`}>{field.label}</label>
                <input
                  type={field.type}
                  value={settings[field.key as keyof typeof settings] as string}
                  onChange={(e) => setSettings({ ...settings, [field.key]: e.target.value })}
                  className={inputCls}
                />
              </div>
            ))}
          </div>
        </Section>

        {/* Appearance & Locale */}
        <Section title="Appearance & Locale" icon={Globe}>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div>
                <p className={`text-sm font-medium ${text}`}>Dark Mode</p>
                <p className={`text-xs ${subtext}`}>Switch between light and dark theme</p>
              </div>
              <button
                onClick={toggleDarkMode}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  darkMode
                    ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                    : "bg-gray-800 text-gray-200 hover:bg-gray-700"
                }`}
              >
                {darkMode ? <Sun size={15} /> : <Moon size={15} />}
                {darkMode ? "Light Mode" : "Dark Mode"}
              </button>
            </div>
            {[
              { label: "Language", key: "language", options: ["English", "French", "Spanish", "Arabic"] },
              { label: "Timezone", key: "timezone", options: ["UTC+0", "UTC+1", "UTC+3", "UTC+5", "UTC-5", "UTC-8"] },
            ].map((field) => (
              <div key={field.key}>
                <label className={`block text-sm font-medium mb-1.5 ${text}`}>{field.label}</label>
                <select
                  value={settings[field.key as keyof typeof settings] as string}
                  onChange={(e) => setSettings({ ...settings, [field.key]: e.target.value })}
                  className={inputCls}
                >
                  {field.options.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* Danger Zone */}
      <div className={`border-2 border-red-200 rounded-2xl p-6 ${darkMode ? "bg-red-950/20" : "bg-red-50/50"}`}>
        <h3 className="text-red-600 font-semibold mb-4">⚠️ Danger Zone</h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="px-4 py-2.5 border-2 border-red-300 text-red-600 rounded-xl text-sm font-medium hover:bg-red-50 transition-colors">
            Clear All Cache
          </button>
          <button className="px-4 py-2.5 border-2 border-red-300 text-red-600 rounded-xl text-sm font-medium hover:bg-red-50 transition-colors">
            Reset Platform Data
          </button>
          <button className="px-4 py-2.5 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700 transition-colors">
            Delete All Users
          </button>
        </div>
      </div>
    </div>
  );
}
