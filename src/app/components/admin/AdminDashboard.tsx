import { useState } from "react";
import { Users, BookOpen, TrendingUp, Award, ArrowUp, ArrowDown, MoreHorizontal, Brain } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Area, AreaChart, Legend
} from "recharts";
import { useApp } from "../../context/AppContext";
import { motion } from "motion/react";

const kpiCards = [
  { label: "Total Users", value: "1,482", change: "+12%", up: true, icon: Users, color: "from-blue-500 to-blue-600", bg: "bg-blue-50", iconColor: "text-blue-600" },
  { label: "Active Courses", value: "87", change: "+5%", up: true, icon: BookOpen, color: "from-green-500 to-emerald-600", bg: "bg-green-50", iconColor: "text-green-600" },
  { label: "Success Rate", value: "78.4%", change: "-2%", up: false, icon: TrendingUp, color: "from-purple-500 to-indigo-600", bg: "bg-purple-50", iconColor: "text-purple-600" },
  { label: "Certificates Issued", value: "342", change: "+18%", up: true, icon: Award, color: "from-amber-500 to-orange-600", bg: "bg-amber-50", iconColor: "text-amber-600" },
];

const enrollmentData = [
  { month: "Jan", students: 210, teachers: 18 },
  { month: "Feb", students: 280, teachers: 22 },
  { month: "Mar", students: 350, teachers: 25 },
  { month: "Apr", students: 420, teachers: 30 },
  { month: "May", students: 390, teachers: 28 },
  { month: "Jun", students: 480, teachers: 35 },
  { month: "Jul", students: 520, teachers: 38 },
];

const roleData = [
  { name: "Students", value: 1248, color: "#3B82F6" },
  { name: "Teachers", value: 186, color: "#8B5CF6" },
  { name: "Admins", value: 48, color: "#F59E0B" },
];

const activityData = [
  { day: "Mon", submissions: 45, logins: 210 },
  { day: "Tue", submissions: 62, logins: 280 },
  { day: "Wed", submissions: 38, logins: 195 },
  { day: "Thu", submissions: 71, logins: 320 },
  { day: "Fri", submissions: 55, logins: 275 },
  { day: "Sat", submissions: 20, logins: 90 },
  { day: "Sun", submissions: 12, logins: 60 },
];

const recentActivity = [
  { user: "Alex Johnson", action: "Enrolled in React Fundamentals", time: "2 min ago", avatar: "AJ", color: "bg-blue-500" },
  { user: "Dr. Sarah Lee", action: "Published new course: Data Science 101", time: "15 min ago", avatar: "SL", color: "bg-purple-500" },
  { user: "Marcus Wang", action: "Submitted Assignment #4", time: "1 hour ago", avatar: "MW", color: "bg-green-500" },
  { user: "Emily Chen", action: "Completed Python for Beginners", time: "2 hours ago", avatar: "EC", color: "bg-pink-500" },
  { user: "James Park", action: "Applied as Teacher", time: "3 hours ago", avatar: "JP", color: "bg-orange-500" },
];

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" className="text-xs font-semibold">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function AdminDashboard() {
  const { darkMode } = useApp();
  const cardBg = darkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-100";
  const text = darkMode ? "text-gray-200" : "text-gray-900";
  const subtext = darkMode ? "text-gray-400" : "text-gray-500";

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold ${text}`}>Admin Dashboard</h1>
          <p className={`text-sm ${subtext}`}>Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium cursor-pointer hover:bg-blue-700 transition-colors">
          <Brain size={16} />
          AI Insights
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`${cardBg} border rounded-2xl p-5 hover:shadow-lg transition-shadow`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
                <card.icon size={20} className={card.iconColor} />
              </div>
              <span className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg ${
                card.up ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
              }`}>
                {card.up ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
                {card.change}
              </span>
            </div>
            <div className={`text-3xl font-bold ${text} mb-1`}>{card.value}</div>
            <div className={`text-sm ${subtext}`}>{card.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Enrollment Chart */}
        <div className={`lg:col-span-2 ${cardBg} border rounded-2xl p-6`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className={`font-semibold ${text}`}>Enrollment Trends</h3>
              <p className={`text-sm ${subtext}`}>Students & teachers over time</p>
            </div>
            <button className={`p-1.5 rounded-lg ${darkMode ? "hover:bg-gray-800 text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}>
              <MoreHorizontal size={16} />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={enrollmentData}>
              <defs>
                <linearGradient id="studGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="teachGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#374151" : "#F3F4F6"} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: darkMode ? "#9CA3AF" : "#6B7280" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: darkMode ? "#9CA3AF" : "#6B7280" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", backgroundColor: darkMode ? "#1F2937" : "#fff" }} />
              <Legend />
              <Area type="monotone" dataKey="students" stroke="#3B82F6" fill="url(#studGrad)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="teachers" stroke="#8B5CF6" fill="url(#teachGrad)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Role Distribution */}
        <div className={`${cardBg} border rounded-2xl p-6`}>
          <h3 className={`font-semibold ${text} mb-1`}>User Distribution</h3>
          <p className={`text-sm ${subtext} mb-4`}>By role</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={roleData} cx="50%" cy="50%" outerRadius={70} dataKey="value" labelLine={false} label={renderCustomLabel}>
                {roleData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {roleData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className={`text-sm ${subtext}`}>{item.name}</span>
                </div>
                <span className={`text-sm font-medium ${text}`}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity */}
        <div className={`${cardBg} border rounded-2xl p-6`}>
          <h3 className={`font-semibold ${text} mb-1`}>Weekly Activity</h3>
          <p className={`text-sm ${subtext} mb-4`}>Submissions & logins this week</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={activityData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#374151" : "#F3F4F6"} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: darkMode ? "#9CA3AF" : "#6B7280" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: darkMode ? "#9CA3AF" : "#6B7280" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", backgroundColor: darkMode ? "#1F2937" : "#fff" }} />
              <Bar dataKey="submissions" fill="#3B82F6" radius={[6, 6, 0, 0]} />
              <Bar dataKey="logins" fill="#E0E7FF" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className={`${cardBg} border rounded-2xl p-6`}>
          <h3 className={`font-semibold ${text} mb-4`}>Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full ${item.color} flex items-center justify-center text-white text-xs font-semibold flex-shrink-0`}>
                  {item.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${text} truncate`}>{item.user}</p>
                  <p className={`text-xs ${subtext} truncate`}>{item.action}</p>
                </div>
                <span className={`text-xs ${subtext} flex-shrink-0`}>{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
